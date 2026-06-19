const QuizResult = require("../models/QuizResult");
const DSAProgress = require("../models/DSAProgress");

const RULES = {
  DSA: {
    weak: "Focus on array manipulation, recursion basics, and time complexity. Practice 5 DSA questions daily.",
    average: "Move to medium-difficulty problems on trees, graphs, and dynamic programming.",
    strong: "Tackle hard-level system design questions and optimize existing solutions.",
  },
  Aptitude: {
    weak: "Practice number series, percentage, and time-speed-distance daily. Aim for 10 questions per session.",
    average: "Work on probability, permutations, and data interpretation sets.",
    strong: "Focus on advanced data interpretation and work on improving speed.",
  },
  "Core CS": {
    weak: "Revise OS concepts (process, deadlock), DBMS (normalization, SQL), and CN (OSI model, TCP/UDP).",
    average: "Deep-dive into DBMS transactions, OS scheduling algorithms, and network protocols.",
    strong: "Explore advanced topics: distributed systems, database indexing, system calls.",
  },
  Verbal: {
    weak: "Practice reading comprehension daily. Focus on grammar rules and vocabulary building.",
    average: "Work on parajumbles, critical reasoning, and sentence correction.",
    strong: "Practice verbal reasoning under time pressure for competitive exams.",
  },
  Coding: {
    weak: "Start with basic programming constructs, loops, and string manipulation.",
    average: "Practice OOP concepts, sorting algorithms, and basic data structures in code.",
    strong: "Work on design patterns, code optimization, and system design fundamentals.",
  },
};

exports.getRecommendations = async (req, res) => {
  try {
    const results = await QuizResult.find({ student: req.user._id }).lean();

    if (results.length === 0) {
      return res.status(200).json({
        message: "Complete at least one assessment to get recommendations.",
        recommendations: [],
        weakAreas: [],
        averageAreas: [],
        strongAreas: [],
        totalAttempts: 0,
        categoriesAttempted: 0,
        overallInsight: null,
      });
    }

    const categoryMap = {};
    results.forEach((r) => {
      if (!categoryMap[r.category]) categoryMap[r.category] = { totalScore: 0, attempts: 0 };
      categoryMap[r.category].totalScore += r.score;
      categoryMap[r.category].attempts += 1;
    });

    const weakAreas = [], averageAreas = [], strongAreas = [], recommendations = [];

    Object.entries(categoryMap).forEach(([category, data]) => {
      const avgScore = Number((data.totalScore / data.attempts).toFixed(1));
      const rules = RULES[category] || { weak: "Needs improvement.", average: "Keep practicing.", strong: "Excellent work." };

      let status, advice, suggestedDifficulty;

      if (avgScore < 50) {
        status = "Needs Work";
        advice = rules.weak;
        suggestedDifficulty = "Easy";
        weakAreas.push({ category, averageScore: avgScore });
      } else if (avgScore < 75) {
        status = "Progressing";
        advice = rules.average;
        suggestedDifficulty = "Medium";
        averageAreas.push({ category, averageScore: avgScore });
      } else {
        status = "Proficient";
        advice = rules.strong;
        suggestedDifficulty = "Hard";
        strongAreas.push({ category, averageScore: avgScore });
      }

      recommendations.push({
        category,
        averageScore: avgScore,
        attempts: data.attempts,
        status,
        suggestedDifficulty,
        advice,
      });
    });

    // Overall insight
    const allScores = results.map(r => r.score);
    const overallAvg = Number((allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(1));

    let overallInsight;
    if (weakAreas.length > strongAreas.length) {
      overallInsight = `Your weakest areas are ${weakAreas.map(w => w.category).join(", ")}. Prioritize these before your placement drive.`;
    } else if (strongAreas.length >= 3) {
      overallInsight = `Strong performance in ${strongAreas.map(s => s.category).join(", ")}. Focus on remaining weak areas to round out your preparation.`;
    } else {
      overallInsight = `Overall average of ${overallAvg}%. Consistent daily practice across all categories will improve your placement readiness.`;
    }

    res.status(200).json({
      totalAttempts: results.length,
      categoriesAttempted: Object.keys(categoryMap).length,
      overallAverage: overallAvg,
      overallInsight,
      weakAreas,
      averageAreas,
      strongAreas,
      recommendations: recommendations.sort((a, b) => a.averageScore - b.averageScore),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};