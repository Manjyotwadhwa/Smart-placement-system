const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");

// This route is protected — only logged in users can access it
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "You accessed a protected route!",
    user: req.user, // this comes from the middleware
  });
});

module.exports = router;