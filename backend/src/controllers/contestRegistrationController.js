const contestRegistrationService = require("../services/contestRegistrationService");

async function register(req, res, next) {
  try {
    const { userId, contestId } = req.params;
    const message = await contestRegistrationService.register(userId, contestId);
    // Original endpoint returned a plain string body - preserved here.
    res.type("text/plain").send(message);
  } catch (err) {
    next(err);
  }
}

async function getUserContests(req, res, next) {
  try {
    const contests = await contestRegistrationService.getUserContests(req.params.userId);
    res.json(contests);
  } catch (err) {
    next(err);
  }
}

module.exports = { register, getUserContests };
