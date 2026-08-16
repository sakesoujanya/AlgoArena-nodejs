const { verifyToken } = require("../utils/jwt");

// Requires a valid "Authorization: Bearer <token>" header.
// On success, attaches { id, email, role } to req.user.
// Mirrors JwtAuthenticationFilter.java + the "authenticated()" rule in SecurityConfig.java.
function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: No token provided",
    });
  }

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);

  if (!decoded) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }

  req.user = decoded; // { id, email, role }
  next();
}

// If a token is present and valid, attaches req.user.
// Never blocks the request either way. Used for public/read endpoints
// where knowing the caller is useful but not required.
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const decoded = verifyToken(authHeader.substring(7));
    if (decoded) {
      req.user = decoded;
    }
  }

  next();
}

// Requires req.user.role === "ADMIN". Must run after protect().
function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Forbidden: Admin access required",
    });
  }
  next();
}

module.exports = { protect, optionalAuth, adminOnly };
