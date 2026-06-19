const express = require("express");
const router = express.Router();
const {
  generateInterview,
  getMyInterviews,
  getInterviewById,
  deleteInterview,
} = require("../controllers/interviewController");
const { protect } = require("../middlewares/authMiddleware");

router.post("/generate", protect, generateInterview);
router.get("/", protect, getMyInterviews);
router.get("/:id", protect, getInterviewById);
router.delete("/:id", protect, deleteInterview);

module.exports = router;