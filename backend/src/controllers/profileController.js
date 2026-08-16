const profileService = require("../services/profileService");

async function getProfile(req, res, next) {
  try {
    const profile = await profileService.getProfile(req.params.userId);
    res.json(profile);
  } catch (err) {
    next(err);
  }
}

module.exports = { getProfile };
