const express = require("express");
const router = express.Router();
const {
  addQuestion,
  getQuestions,
  getQuestionById,
  deleteQuestion,
} = require("../controllers/questionController");
const { protect } = require("../middlewares/authMiddleware");
const { adminOnly } = require("../middlewares/adminMiddleware");

// Public-ish — any logged in user can view questions
router.get("/", protect, getQuestions);
router.get("/:id", protect, getQuestionById);

// Admin only — protected by two middlewares chained together
router.post("/", protect, adminOnly, addQuestion);
router.delete("/:id", protect, adminOnly, deleteQuestion);

module.exports = router;