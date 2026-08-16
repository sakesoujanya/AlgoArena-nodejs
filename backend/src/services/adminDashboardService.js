const User = require("../models/User");
const Problem = require("../models/Problem");
const Contest = require("../models/Contest");
const Submission = require("../models/Submission");

async function getDashboard() {
  const [totalUsers, totalProblems, totalContests, totalSubmissions] = await Promise.all([
    User.count(),
    Problem.count(),
    Contest.count(),
    Submission.count(),
  ]);

  return { totalUsers, totalProblems, totalContests, totalSubmissions };
}

module.exports = { getDashboard };
