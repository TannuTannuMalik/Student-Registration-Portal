// =============================================
// server/middleware/authMiddleware.js — JWT Verification
// Protects routes that require authentication
// =============================================

const jwt = require("jsonwebtoken");

/**
 * Middleware that verifies a JWT token on protected routes.
 * Expects the token in the Authorization header:
 *   Authorization: Bearer <token>
 *
 * If valid, attaches the decoded payload (studentId, email) to req.student.
 * If missing or invalid, responds with 401 Unauthorized.
 */
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check that a Bearer token is present
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorised: No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify the token using the shared secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.student = decoded; // Attach decoded data for downstream handlers
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorised: Invalid or expired token." });
  }
};

module.exports = { protect };
