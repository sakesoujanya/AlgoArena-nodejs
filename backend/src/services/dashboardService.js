const Submission = require("../models/Submission");
const ContestRegistration = require("../models/ContestRegistration");

// Mirrors DashboardService.getDashboard(). A handful of fields (coding streak,
// medium/hard breakdown, global rank) were "Temporary values" set to 0 in the
// original Spring Boot implementation as well — that limitation is preserved
// here rather than inventing new logic that the original project never had.
async function getDashboard(userId) {
  const totalSubmissions = await Submission.countByUserId(userId);
  const accepted = await Submission.countByUserIdAndStatus(userId, "Accepted");
  const contestsJoined = await ContestRegistration.countByUserId(userId);

  const acceptanceRate = totalSubmissions > 0 ? (accepted * 100.0) / totalSubmissions : 0;

  return {
    problemsSolved: accepted,
    totalSubmissions,
    acceptanceRate,
    contestsJoined,
    totalPoints: accepted * 100,
    globalRank: 0,
    codingStreak: 0,
    longestStreak: 0,
    easySolved: accepted,
    mediumSolved: 0,
    hardSolved: 0,
    solvedThisWeek: accepted,
    weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
  };
}

module.exports = { getDashboard };
