const mongoose = require("mongoose");

const CodingProblemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: true },
  topic: { type: String, required: true },
  companies: [{ type: String }],
  problemStatement: { type: String, required: true },
  constraints: [{ type: String }],
  examples: [
    {
      input: { type: String },
      output: { type: String },
      explanation: { type: String },
    },
  ],
  expectedApproach: { type: String, required: true },
  timeComplexity: { type: String },
  spaceComplexity: { type: String },
  hints: [{ type: String }],
  similarProblems: [{ type: String }],
}, { timestamps: true });

CodingProblemSchema.index({ difficulty: 1, topic: 1 });
CodingProblemSchema.index({ companies: 1 });

module.exports = mongoose.model("CodingProblem", CodingProblemSchema);