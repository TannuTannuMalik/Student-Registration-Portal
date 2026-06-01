// =============================================
// server/controllers/studentController.js
// Handles register and login business logic
// =============================================

const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

/**
 * Generates a signed JWT token containing the student's ID and email.
 * Token expires after 7 days.
 */
const generateToken = (studentId, email) => {
  return jwt.sign(
    { studentId, email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// ── POST /api/students/register ──
/**
 * Registers a new student.
 * Checks for existing email, creates record, returns success message.
 */
const registerStudent = async (req, res) => {
  try {
    const { fullName, email, contactNumber, gender, password, confirmPassword } =
      req.body;

    // Confirm passwords match before doing any DB work
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match." });
    }

    // Check whether this email is already in use
    const existing = await Student.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    }

    // Create and save the new student (password is hashed via pre-save hook)
    const student = new Student({ fullName, email, contactNumber, gender, password });
    await student.save();

    return res
      .status(201)
      .json({ message: "Registration successful! Please log in." });
  } catch (error) {
    console.error("[Register] Error:", error.message);
    return res.status(500).json({ message: "Server error during registration." });
  }
};

// ── POST /api/students/login ──
/**
 * Authenticates a student and returns a JWT token on success.
 */
const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the student by email
    const student = await Student.findOne({ email: email.toLowerCase() });
    if (!student) {
      // Generic message — don't reveal whether email exists
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Verify the password against the stored hash
    const isMatch = await student.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Issue a JWT token for the authenticated session
    const token = generateToken(student._id.toString(), student.email);

    return res.status(200).json({
      token,
      studentName: student.fullName,
      message: "Login successful.",
    });
  } catch (error) {
    console.error("[Login] Error:", error.message);
    return res.status(500).json({ message: "Server error during login." });
  }
};

module.exports = { registerStudent, loginStudent };
