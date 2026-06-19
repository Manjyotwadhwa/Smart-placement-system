const Streak = require("../models/Streak");

exports.getStreak = async (req, res) => {
  try {
    let streak = await Streak.findOne({ student: req.user._id });
    if (!streak) {
      streak = await Streak.create({ student: req.user._id });
    }
    res.json(streak);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateStreak = async (req, res) => {
  try {
    let streak = await Streak.findOne({ student: req.user._id });
    if (!streak) streak = new Streak({ student: req.user._id });

    const today = new Date();
    today.setHours(0,0,0,0);

    const last = streak.lastActivityDate ? new Date(streak.lastActivityDate) : null;
    if (last) last.setHours(0,0,0,0);

    const isToday = last && last.getTime() === today.getTime();
    const isYesterday = last && (today - last) === 86400000;

    if (!isToday) {
      streak.currentStreak = isYesterday ? streak.currentStreak + 1 : 1;
      streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
      streak.lastActivityDate = new Date();

      // Mark today in weekly activity
      const week = [...streak.weekActivity];
      const dayIndex = new Date().getDay();
      week[dayIndex] = true;
      streak.weekActivity = week;

      await streak.save();
    }

    res.json(streak);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};