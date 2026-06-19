const mongoose = require("mongoose");

const InterviewSessionSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  questions: [
    {
      question: { type: String, required: true },
      followUp: { type: String },
      modelAnswer: { type: String, required: true },
      type: { type: String },
    },
  ],
}, { timestamps: true });

InterviewSessionSchema.index({ student: 1, createdAt: -1 });

module.exports = mongoose.model("InterviewSession", InterviewSessionSchema);