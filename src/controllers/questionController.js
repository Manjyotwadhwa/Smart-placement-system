const Question = require("../models/Question");

// ─── ADD QUESTION (Admin only) ────────────────────────────
exports.addQuestion = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      difficulty,
      options,
      explanation,
      tags,
    } = req.body;

    // Make sure exactly one option is marked correct
    const correctOptions = options.filter((o) => o.isCorrect);
    if (correctOptions.length !== 1) {
      return res.status(400).json({
        message: "Exactly one correct option is required",
      });
    }

    const question = await Question.create({
      title,
      description,
      category,
      difficulty,
      options,
      explanation,
      tags,
      createdBy: req.user._id, // comes from authMiddleware
    });

    res.status(201).json({
      message: "Question added successfully",
      question,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ─── GET ALL QUESTIONS (with filters) ────────────────────
exports.getQuestions = async (req, res) => {
  try {
    const { category, difficulty, tags, company, limit } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const tagFilters = [];
    if (tags) tagFilters.push(...tags.split(","));
    if (company) tagFilters.push(company);
    if (tagFilters.length > 0) filter.tags = { $in: tagFilters };

    let query = Question.find(filter)
      .select("-options.isCorrect")
      .populate("createdBy", "name email");

    if (limit) query = query.limit(Number(limit));

    const questions = await query;

    res.status(200).json({
      count: questions.length,
      filterApplied: filter,
      questions,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// ─── GET SINGLE QUESTION ──────────────────────────────────
exports.getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.status(200).json({ question });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ─── DELETE QUESTION (Admin only) ────────────────────────
exports.deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    await question.deleteOne();

    res.status(200).json({ message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};