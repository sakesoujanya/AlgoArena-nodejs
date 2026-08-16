const User = require("../models/User");

async function getProfile(userId) {
  const user = await User.findById(userId);
  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
  };
}

module.exports = { getProfile };
