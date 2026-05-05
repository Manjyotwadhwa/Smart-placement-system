const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
// Middleware to parse incoming JSON requests
app.use(express.json());

app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/users", require("./src/routes/userRoutes"));
app.use("/api/questions", require("./src/routes/questionRoutes"));
app.use("/api/quiz", require("./src/routes/quizRoutes"));
app.use("/api/recommendations", require("./src/routes/recommendationRoutes"));
app.use("/api/dsa", require("./src/routes/dsaRoutes"));

// Health check route — just to confirm the server works
app.get("/", (req, res) => {
  res.json({ message: "Smart Prep System API is running!" });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});