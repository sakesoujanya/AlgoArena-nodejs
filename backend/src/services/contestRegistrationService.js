const ContestRegistration = require("../models/ContestRegistration");

async function register(userId, contestId) {
  const alreadyRegistered = await ContestRegistration.exists(userId, contestId);

  if (alreadyRegistered) {
    return "Already Registered";
  }

  await ContestRegistration.create(userId, contestId);

  return "Contest Registration Successful";
}

async function getUserContests(userId) {
  return ContestRegistration.findByUserId(userId);
}

module.exports = { register, getUserContests };
