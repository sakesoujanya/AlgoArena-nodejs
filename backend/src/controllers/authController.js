const authService = require("../services/authService");

// POST /api/auth/register
async function register(req, res, next) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "username, email and password are required" });
    }

    const message = await authService.register({ username, email, password });

    // The original Spring Boot endpoint returned a plain string body
    // (not JSON) - preserved here so the frontend's `response.data`
    // handling continues to work unchanged.
    res.type("text/plain").send(message);
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "email and password are required" });
    }

    const result = await authService.login({ email, password });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/profile (requires a valid JWT)
async function profile(req, res, next) {
  try {
    const profileData = await authService.getProfile(req.user.email);
    res.json(profileData);
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, profile };
