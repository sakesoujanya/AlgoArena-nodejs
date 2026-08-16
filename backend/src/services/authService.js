const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { generateToken } = require("../utils/jwt");

// Mirrors UserService.register(): every newly registered user is a normal USER.
async function register({ username, email, password }) {
  const existing = await User.findByEmail(email);
  if (existing) {
    const err = new Error("Email already registered");
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({ username, email, password: hashedPassword, role: "USER" });

  return "User Registered Successfully";
}

// Mirrors UserService.login(). Note: on failure this returns a descriptive
// token string instead of throwing, matching the original API's behavior
// so the existing frontend's AuthContext.login() logic keeps working unchanged.
async function login({ email, password }) {
  const user = await User.findByEmail(email);

  if (!user) {
    return { token: "User Not Found" };
  }

  const matches = await bcrypt.compare(password, user.password);

  if (!matches) {
    return { token: "Invalid Credentials" };
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });

  return { token, role: user.role };
}

// Mirrors AuthController.profile(). Password hash is intentionally excluded
// from the response (the original Spring Boot app returned the raw User
// entity including the hashed password — fixed here for security).
async function getProfile(email) {
  const user = await User.findByEmail(email);
  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }
  return User.toSafeUser(user);
}

module.exports = { register, login, getProfile };
