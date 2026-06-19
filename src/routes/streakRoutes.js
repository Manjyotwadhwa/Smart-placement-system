const express = require("express");
const router = express.Router();
const { getStreak, updateStreak } = require("../controllers/streakController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/", protect, getStreak);
router.post("/update", protect, updateStreak);

module.exports = router;