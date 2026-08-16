const jwt = require("jsonwebtoken");
require("dotenv").config();

const SECRET_KEY = process.env.JWT_SECRET || "algoarena_secret_key_for_jwt_authentication_123456789";
const EXPIRES_IN = "24h"; // matches original JwtUtil (24 hours)

// Generates a signed JWT for the given user. Mirrors JwtUtil.generateToken().
function generateToken(payload) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: EXPIRES_IN });
}

// Verifies a token and returns its decoded payload, or null if invalid.
// Mirrors JwtUtil.validateToken() + extractEmail().
function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    return null;
  }
}

module.exports = { generateToken, verifyToken };
