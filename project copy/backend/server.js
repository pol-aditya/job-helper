// const express = require("express");
// const app = express();

// const chatRoutes = require("./routes/chatRoutes");
// const resumeRoutes = require("./routes/resumeRoutes");
// const jobRoutes = require("./routes/jobRoutes");
// const quizRoutes = require("./routes/quizRoutes");

// app.use(express.json());

// // API routes
// app.use("/api", chatRoutes);
// app.use("/api", resumeRoutes);
// app.use("/api", jobRoutes);
// app.use("/api", quizRoutes);

// app.get("/", (req, res) => {
//     res.send("Backend is running");
// });

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });


// const resumeRoutes = require("./routes/resumeRoutes");

// app.use("/api", resumeRoutes);

// const jobRoutes = require("./routes/jobRoutes");

// app.use("/api", jobRoutes);


// const router = express.Router();

// const { generateQuizQuestions } = require("../controllers/quizController");

// router.get("/generate-quiz", generateQuizQuestions);

// module.exports = router;


const express = require("express");
const cors = require("cors");
require("./config/db");

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5500', 'http://localhost:8000', '*'],
  credentials: true
}));

// Routes
const chatRoutes = require("./routes/chatRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const jobRoutes = require("./routes/jobRoutes");
const quizRoutes = require("./routes/quizRoutes");
const resumeGeneratorRoutes = require("./routes/resumeGeneratorRoutes");
const resumeCustomizerRoutes = require("./routes/resumeCustomizerRoutes");
const resumeUploadRoutes = require("./routes/resumeUploadRoutes");
const resumeAnalyzerRoutes = require("./routes/resumeAnalyzerRoutes");
const jobRecommendationRoutes = require("./routes/jobRecommendationRoutes");
const atsRoutes = require("./routes/atsRoutes");
const linkedinRoutes = require("./routes/linkedinRoutes");

// API routes
app.use("/api", chatRoutes);
app.use("/api", resumeRoutes);
app.use("/api", jobRoutes);
app.use("/api", quizRoutes);
app.use("/api", resumeGeneratorRoutes);
app.use("/api", resumeCustomizerRoutes);
app.use("/api", resumeUploadRoutes);
app.use("/api", resumeAnalyzerRoutes);
app.use("/api", jobRecommendationRoutes);
app.use("/api", atsRoutes);
app.use("/api", linkedinRoutes);

// Health check endpoints
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running", timestamp: new Date() });
});

// Health check
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});