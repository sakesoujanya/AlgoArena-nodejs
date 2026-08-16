const leaderboardService = require("../services/leaderboardService");

async function saveLeaderboard(req, res, next) {
  try {
    const entry = await leaderboardService.saveLeaderboard(req.body);
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
}

async function getLeaderboard(req, res, next) {
  try {
    const leaderboard = await leaderboardService.getLeaderboard();
    res.json(leaderboard);
  } catch (err) {
    next(err);
  }
}

async function getUserLeaderboard(req, res, next) {
  try {
    const entry = await leaderboardService.getUserLeaderboard(req.params.userId);
    res.json(entry);
  } catch (err) {
    next(err);
  }
}

module.exports = { saveLeaderboard, getLeaderboard, getUserLeaderboard };
