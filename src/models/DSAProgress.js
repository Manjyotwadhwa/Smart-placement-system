const mongoose = require("mongoose");

const dsaProgressSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    topic: {
      type: String,
      required: true,
      enum: [
        "Arrays",
        "Strings",
        "Linked List",
        "Stack",
        "Queue",
        "Binary Search",
        "Sorting",
        "Recursion",
        "Trees",
        "Binary Search Tree",
        "Graphs",
        "Dynamic Programming",
        "Greedy",
        "Backtracking",
        "Hashing",
      ],
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    notes: {
      type: String, // student can add personal notes per topic
      default: "",
    },
  },
  { timestamps: true }
);

// One student can only have ONE entry per topic
dsaProgressSchema.index({ student: 1, topic: 1 }, { unique: true });

module.exports = mongoose.model("DSAProgress", dsaProgressSchema);