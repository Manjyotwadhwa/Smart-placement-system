const express = require("express");
const router = express.Router();
const { getRecommendations } = require("../controllers/recommendationController");
const { protect } = require("../middlewares/authMiddleware");

// Protected — student must be logged in
router.get("/", protect, getRecommendations);

module.exports = router;