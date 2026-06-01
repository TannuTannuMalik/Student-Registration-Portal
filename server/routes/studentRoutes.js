// =============================================
// server/routes/studentRoutes.js — API Routes
// Maps HTTP endpoints to controller functions
// =============================================

const express = require("express");
const router = express.Router();
const {
  registerStudent,
  loginStudent,
} = require("../controllers/studentController");
const { protect } = require("../middleware/authMiddleware");

// ── Public routes (no token required) ──

// POST /api/students/register — Create a new student account
router.post("/register", registerStudent);

// POST /api/students/login — Authenticate and receive JWT
router.post("/login", loginStudent);

// ── Protected route example (requires valid JWT) ──

// GET /api/students/profile — Returns the authenticated student's payload
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Access granted.",
    student: req.student, // Decoded JWT payload: { studentId, email }
  });
});

module.exports = router;
