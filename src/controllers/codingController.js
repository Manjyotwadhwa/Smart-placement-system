const CodingProblem = require("../models/CodingProblem");

exports.getProblems = async (req, res) => {
  try {
    const { difficulty, topic, company, search, limit } = req.query;
    const filter = {};

    if (difficulty) filter.difficulty = difficulty;
    if (topic) filter.topic = topic;
    if (company) filter.companies = { $in: [company] };
    if (search) filter.title = { $regex: search, $options: "i" };

    let query = CodingProblem.find(filter).sort({ difficulty: 1, createdAt: 1 });
    if (limit) query = query.limit(Number(limit));

    const problems = await query.lean();

    const stats = {
      total: problems.length,
      easy: problems.filter(p => p.difficulty === "Easy").length,
      medium: problems.filter(p => p.difficulty === "Medium").length,
      hard: problems.filter(p => p.difficulty === "Hard").length,
    };

    res.status(200).json({ stats, problems });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getProblemById = async (req, res) => {
  try {
    const problem = await CodingProblem.findById(req.params.id).lean();
    if (!problem) return res.status(404).json({ message: "Problem not found" });
    res.status(200).json({ problem });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getTopics = async (req, res) => {
  try {
    const topics = await CodingProblem.distinct("topic");
    res.status(200).json({ topics });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};