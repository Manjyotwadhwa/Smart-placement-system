const express = require("express");
const router = express.Router();
const {
  startQuiz,
  submitQuiz,
  getMyResults,
  getResultById,
} = require("../controllers/quizController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/start", protect, startQuiz);
router.post("/submit", protect, submitQuiz);
router.get("/my-results", protect, getMyResults);
router.get("/my-results/:id", protect, getResultById);

module.exports = router;