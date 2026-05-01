const QuizResult = require("../models/QuizResult");

exports.getRecommendations = async (req, res) => {
  try {
    // 1. Fetch all quiz results for the logged-in student
    const results = await QuizResult.find({ student: req.user._id });

    if (results.length === 0) {
      return res.status(200).json({
        message: "No quiz attempts yet. Start a quiz to get recommendations!",
        recommendations: [],
      });
    }

    // 2. Group results by category and collect scores
    const categoryMap = {};

    results.forEach((result) => {
      if (!categoryMap[result.category]) {
        categoryMap[result.category] = { totalScore: 0, attempts: 0 };
      }
      categoryMap[result.category].totalScore += result.score;
      categoryMap[result.category].attempts += 1;
    });

    // 3. Calculate average score per category
    const weakAreas = [];
    const averageAreas = [];
    const strongAreas = [];
    const recommendations = [];

    Object.entries(categoryMap).forEach(([category, data]) => {
      const avgScore = data.totalScore / data.attempts;
      const roundedAvg = Math.round(avgScore * 100) / 100;

      // 4. Classify based on average score
      if (avgScore < 60) {
        weakAreas.push({ category, averageScore: roundedAvg });
        recommendations.push({
          category,
          averageScore: roundedAvg,
          status: "Weak",
          suggestedDifficulty: "Easy",
          message: `Your ${category} average is ${roundedAvg}%. Focus on Easy questions first to build your foundation.`,
        });
      } else if (avgScore <= 80) {
        averageAreas.push({ category, averageScore: roundedAvg });
        recommendations.push({
          category,
          averageScore: roundedAvg,
          status: "Average",
          suggestedDifficulty: "Medium",
          message: `Your ${category} average is ${roundedAvg}%. Practice Medium questions to push past 80%.`,
        });
      } else {
        strongAreas.push({ category, averageScore: roundedAvg });
        recommendations.push({
          category,
          averageScore: roundedAvg,
          status: "Strong",
          suggestedDifficulty: "Hard",
          message: `Great work on ${category} with ${roundedAvg}%! Challenge yourself with Hard questions.`,
        });
      }
    });

    // 5. Send structured response
    res.status(200).json({
      totalAttempts: results.length,
      categoriesAttempted: Object.keys(categoryMap).length,
      weakAreas,
      averageAreas,
      strongAreas,
      recommendations,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};