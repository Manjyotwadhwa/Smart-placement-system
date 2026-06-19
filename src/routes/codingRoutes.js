const express = require("express");
const router = express.Router();
const { getProblems, getProblemById, getTopics } = require("../controllers/codingController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/", protect, getProblems);
router.get("/topics", protect, getTopics);
router.get("/:id", protect, getProblemById);

module.exports = router;