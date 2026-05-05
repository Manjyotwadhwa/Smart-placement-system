const express = require("express");
const router = express.Router();
const {
  getProgress,
  updateTopic,
  getPendingTopics,
} = require("../controllers/dsaController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/", protect, getProgress);
router.put("/update", protect, updateTopic);
router.get("/pending", protect, getPendingTopics);

module.exports = router;