const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db");

dotenv.config();
connectDB();

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "https://smart-placement-system-mine.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/users", require("./src/routes/userRoutes"));
app.use("/api/questions", require("./src/routes/questionRoutes"));
app.use("/api/quiz", require("./src/routes/quizRoutes"));
app.use("/api/recommendations", require("./src/routes/recommendationRoutes"));
app.use("/api/dsa", require("./src/routes/dsaRoutes"));
app.use("/api/streak", require("./src/routes/streakRoutes"));
app.use("/api/ai", require("./src/routes/aiRoutes"));
app.use("/api/interview", require("./src/routes/interviewRoutes"));
app.use("/api/coding", require("./src/routes/codingRoutes"));

app.get("/", (req, res) =>
  res.json({
    message: "SmartPrep API running!",
    status: "ok"
  })
);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Internal server error",
    error: err.message
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);