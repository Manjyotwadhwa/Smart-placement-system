const Question = require("../models/Question");
const QuizResult = require("../models/QuizResult");

// ─── START QUIZ — fetch questions by category ─────────────
exports.startQuiz = async (req, res) => {
  try {
    const { category, difficulty, limit = 10 } = req.query;

    let filter = {};
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    // Fetch questions — hide correct answers
    const questions = await Question.find(filter)
      .select("-options.isCorrect")
      .limit(Number(limit));

    if (questions.length === 0) {
      return res.status(404).json({
        message: "No questions found for this category",
      });
    }

    res.status(200).json({
      message: "Quiz started",
      totalQuestions: questions.length,
      questions,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ─── SUBMIT QUIZ — evaluate and save result ───────────────
exports.submitQuiz = async (req, res) => {
  try {
    const { category, timeTaken, answers } = req.body;

    // answers format:
    // [{ questionId: "...", selectedOption: "O(log n)" }]

    if (!answers || answers.length === 0) {
      return res.status(400).json({ message: "No answers submitted" });
    }

    let correctAnswers = 0;
    const evaluatedAnswers = [];

    // Evaluate each answer
    for (const answer of answers) {
      const question = await Question.findById(answer.questionId);

      if (!question) continue;

      // Find the correct option text
      const correctOption = question.options.find((o) => o.isCorrect);
      const isCorrect = correctOption?.text === answer.selectedOption;

      if (isCorrect) correctAnswers++;

      evaluatedAnswers.push({
        question: question._id,
        selectedOption: answer.selectedOption,
        isCorrect,
      });
    }

    const totalQuestions = evaluatedAnswers.length;
    const score = ((correctAnswers / totalQuestions) * 100).toFixed(2);

    // Save result to DB
    const result = await QuizResult.create({
      student: req.user._id,
      category,
      totalQuestions,
      correctAnswers,
      score: Number(score),
      timeTaken,
      answers: evaluatedAnswers,
    });

    res.status(201).json({
      message: "Quiz submitted successfully",
      result: {
        category,
        totalQuestions,
        correctAnswers,
        score: `${score}%`,
        timeTaken: `${timeTaken}s`,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ─── GET MY QUIZ HISTORY ──────────────────────────────────
exports.getMyResults = async (req, res) => {
  try {
    const results = await QuizResult.find({ student: req.user._id })
      .sort({ createdAt: -1 }) // newest first
      .select("-answers");     // don't send full answer breakdown in list

    res.status(200).json({
      totalAttempts: results.length,
      results,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ─── GET ONE RESULT IN DETAIL ─────────────────────────────
exports.getResultById = async (req, res) => {
  try {
    const result = await QuizResult.findById(req.params.id)
      .populate("student", "name email")
      .populate("answers.question", "title explanation");

    if (!result) {
      return res.status(404).json({ message: "Result not found" });
    }

    // Make sure student can only see their own results
    if (result.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json({ result });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};