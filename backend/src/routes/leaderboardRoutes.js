const express = require("express");
const router = express.Router();
const leaderboardController = require("../controllers/leaderboardController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, leaderboardController.saveLeaderboard);
router.get("/", leaderboardController.getLeaderboard);
router.get("/user/:userId", leaderboardController.getUserLeaderboard);

module.exports = router;
