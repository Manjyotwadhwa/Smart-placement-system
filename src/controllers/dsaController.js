const DSAProgress = require("../models/DSAProgress");

// All 15 DSA topics
const ALL_TOPICS = [
  "Arrays", "Strings", "Linked List", "Stack", "Queue",
  "Binary Search", "Sorting", "Recursion", "Trees",
  "Binary Search Tree", "Graphs", "Dynamic Programming",
  "Greedy", "Backtracking", "Hashing",
];

// ─── GET FULL DSA PROGRESS ────────────────────────────────
exports.getProgress = async (req, res) => {
  try {
    // Fetch whatever topics this student has touched
    const progress = await DSAProgress.find({ student: req.user._id });

    // Map existing progress by topic name for quick lookup
    const progressMap = {};
    progress.forEach((p) => {
      progressMap[p.topic] = p;
    });

    // Build full topic list — show ALL topics, even untouched ones
    const fullProgress = ALL_TOPICS.map((topic) => ({
      topic,
      status: progressMap[topic]?.status || "pending",
      notes: progressMap[topic]?.notes || "",
      updatedAt: progressMap[topic]?.updatedAt || null,
    }));

    // Calculate stats
    const completed = fullProgress.filter(
      (t) => t.status === "completed"
    ).length;
    const inProgress = fullProgress.filter(
      (t) => t.status === "in-progress"
    ).length;
    const pending = fullProgress.filter(
      (t) => t.status === "pending"
    ).length;
    const completionPercentage = ((completed / ALL_TOPICS.length) * 100).toFixed(1);

    res.status(200).json({
      totalTopics: ALL_TOPICS.length,
      completed,
      inProgress,
      pending,
      completionPercentage: `${completionPercentage}%`,
      topics: fullProgress,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ─── UPDATE TOPIC STATUS ──────────────────────────────────
exports.updateTopic = async (req, res) => {
  try {
    const { topic, status, notes } = req.body;

    // Validate topic exists in our list
    if (!ALL_TOPICS.includes(topic)) {
      return res.status(400).json({ message: "Invalid topic name" });
    }

    // findOneAndUpdate with upsert:
    // → If entry exists → update it
    // → If not exists → create it
    const updated = await DSAProgress.findOneAndUpdate(
      { student: req.user._id, topic },
      { status, notes },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: `${topic} marked as ${status}`,
      progress: updated,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ─── GET PENDING TOPICS ONLY ──────────────────────────────
exports.getPendingTopics = async (req, res) => {
  try {
    const completed = await DSAProgress.find({
      student: req.user._id,
      status: "completed",
    }).distinct("topic"); // returns array of just topic names

    const pending = ALL_TOPICS.filter(
      (topic) => !completed.includes(topic)
    );

    res.status(200).json({
      pendingCount: pending.length,
      pendingTopics: pending,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};