const express = require("express");
const router = express.Router();
const { getStudyPlan, getMockInterview } = require("../controllers/aiController");
const { protect } = require("../middlewares/authMiddleware");

router.post("/study-plan", protect, getStudyPlan);
router.post("/mock-interview", protect, getMockInterview);

module.exports = router;