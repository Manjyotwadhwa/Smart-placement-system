const mongoose = require("mongoose");

const streakSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true, 
    unique: true 
  },
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastActivityDate: { type: Date, default: null },
  weekActivity: { 
    type: [Boolean], 
    default: [false,false,false,false,false,false,false] 
  },
}, { timestamps: true });

module.exports = mongoose.model("Streak", streakSchema);