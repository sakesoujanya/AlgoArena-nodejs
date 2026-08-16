const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const problemRoutes = require("./routes/problemRoutes");
const contestRoutes = require("./routes/contestRoutes");
const contestRegistrationRoutes = require("./routes/contestRegistrationRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const profileRoutes = require("./routes/profileRoutes");
const testCaseRoutes = require("./routes/testCaseRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");

const app = express();

// CORS - mirrors config/CorsConfig.java (allows the Vite dev server origin)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ success: true, message: "AlgoArena API is running" });
});

// Route mounting - mirrors each @RequestMapping base path from the
// original Spring Boot controllers.
app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/contests", contestRoutes);
app.use("/api/contest-registration", contestRegistrationRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/testcases", testCaseRoutes);
app.use("/api/admin", adminDashboardRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
