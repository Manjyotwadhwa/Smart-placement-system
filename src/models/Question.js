const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Question title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    category: {
      type: String,
      enum: ["DSA", "Aptitude", "Core CS", "Verbal", "Coding"],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    options: [
      {
        text: { type: String, required: true },
        isCorrect: { type: Boolean, required: true },
      },
    ],
    explanation: {
      type: String, // why the correct answer is correct
    },
    tags: [String], // e.g. ["arrays", "sorting", "TCS"]
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // links to whoever created it
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);