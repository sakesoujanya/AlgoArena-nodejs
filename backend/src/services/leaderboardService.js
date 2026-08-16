const Leaderboard = require("../models/Leaderboard");

async function saveLeaderboard(data) {
  const userId = data.userId || data.user?.id;
  if (!userId) {
    const err = new Error("userId is required");
    err.statusCode = 400;
    throw err;
  }
  return Leaderboard.save({
    userId,
    problemsSolved: data.problemsSolved || 0,
    score: data.score || 0,
  });
}

async function getLeaderboard() {
  return Leaderboard.findAll();
}

async function getUserLeaderboard(userId) {
  return Leaderboard.findByUserId(userId);
}

module.exports = { saveLeaderboard, getLeaderboard, getUserLeaderboard };
