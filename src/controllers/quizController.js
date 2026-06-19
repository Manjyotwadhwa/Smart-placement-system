const Question = require("../models/Question");
const QuizResult = require("../models/QuizResult");
const Streak = require("../models/Streak");

exports.startQuiz = async (req, res) => {
  try {
    const { category, difficulty, limit = 10 } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (difficulty && difficulty !== "All") filter.difficulty = difficulty;

    const requestedLimit = Number(limit);
    const availableCount = await Question.countDocuments(filter);

    const questions = await Question.find(filter)
      .select("-options.isCorrect -createdBy")
      .limit(requestedLimit)
      .lean();

    if (questions.length === 0) {
      return res.status(404).json({
        message: `No questions found for category: ${category}, difficulty: ${difficulty}`,
        filter,
      });
    }

    const shuffled = questions.sort(() => Math.random() - 0.5);

    res.status(200).json({
      message: "Assessment started",
      totalQuestions: shuffled.length,
      requestedQuestions: requestedLimit,
      availableInBank: availableCount,
      shortfall: availableCount < requestedLimit,
      questions: shuffled,
    });
  } catch (error) {
    console.error("startQuiz error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
exports.submitQuiz = async (req, res) => {
  try {
    const { category, timeTaken, answers } = req.body;

    if (!answers || answers.length === 0) {
      return res.status(400).json({ message: "No answers submitted" });
    }

    let correctAnswers = 0;
    const evaluatedAnswers = [];
    const explanations = [];

    for (const answer of answers) {
      const question = await Question.findById(answer.questionId);
      if (!question) continue;

      const correctOption = question.options.find((o) => o.isCorrect);
      const isCorrect = correctOption?.text === answer.selectedOption;
      if (isCorrect) correctAnswers++;

      evaluatedAnswers.push({
        question: question._id,
        selectedOption: answer.selectedOption,
        isCorrect,
      });

      explanations.push({
        questionId: question._id,
        title: question.title,
        correctAnswer: correctOption?.text,
        selectedAnswer: answer.selectedOption,
        isCorrect,
        explanation: question.explanation || "Refer to standard study material.",
      });
    }

    const totalQuestions = evaluatedAnswers.length;
    const score = ((correctAnswers / totalQuestions) * 100).toFixed(1);

    await QuizResult.create({
      student: req.user._id,
      category: category || "Mixed",
      totalQuestions,
      correctAnswers,
      score: Number(score),
      timeTaken: timeTaken || 0,
      answers: evaluatedAnswers,
    });

    // Update streak
    try {
      let streak = await Streak.findOne({ student: req.user._id });
      if (!streak) streak = new Streak({ student: req.user._id });
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const last = streak.lastActivityDate ? new Date(streak.lastActivityDate) : null;
      if (last) last.setHours(0, 0, 0, 0);
      const isToday = last && last.getTime() === today.getTime();
      const isYesterday = last && (today - last) === 86400000;
      if (!isToday) {
        streak.currentStreak = isYesterday ? streak.currentStreak + 1 : 1;
        streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
        streak.lastActivityDate = new Date();
        const week = [...streak.weekActivity];
        week[new Date().getDay()] = true;
        streak.weekActivity = week;
        await streak.save();
      }
    } catch (e) { console.error("Streak error:", e.message); }

    res.status(201).json({
      message: "Assessment submitted",
      result: {
        category: category || "Mixed",
        totalQuestions,
        correctAnswers,
        score: Number(score),
        timeTaken,
        explanations,
      },
    });
  } catch (error) {
    console.error("submitQuiz error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getMyResults = async (req, res) => {
  try {
    const results = await QuizResult.find({ student: req.user._id })
      .sort({ createdAt: -1 })
      .select("-answers")
      .lean();
    res.status(200).json({ totalAttempts: results.length, results });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getResultById = async (req, res) => {
  try {
    const result = await QuizResult.findById(req.params.id)
      .populate("student", "name email")
      .populate("answers.question", "title explanation options");
    if (!result) return res.status(404).json({ message: "Result not found" });
    if (result.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }
    res.status(200).json({ result });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};