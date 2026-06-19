const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const Question = require("../models/Question");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const CATS = ["DSA","Aptitude","Core CS","Verbal","Coding"];
const DIFFS = ["Easy","Medium","Hard"];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Category | Difficulty | Count");
  console.log("------------------------------");
  for (const cat of CATS) {
    for (const diff of DIFFS) {
      const count = await Question.countDocuments({ category: cat, difficulty: diff });
      const flag = count < 10 ? " SHORT" : "";
      console.log(`${cat} | ${diff} | ${count}${flag}`);
    }
  }
  process.exit(0);
})();