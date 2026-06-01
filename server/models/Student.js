// =============================================
// server/models/Student.js — Mongoose Model
// Defines the schema for a registered student
// =============================================

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const studentSchema = new mongoose.Schema(
  {
    // Student's full name
    fullName: {
      type: String,
      required: [true, "Full name is required."],
      trim: true,
      minlength: [2, "Name must be at least 2 characters."],
    },

    // Unique email used for login
    email: {
      type: String,
      required: [true, "Email is required."],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format."],
    },

    // Contact phone number
    contactNumber: {
      type: String,
      required: [true, "Contact number is required."],
      match: [/^\+?[0-9]{8,15}$/, "Invalid phone number format."],
    },

    // Gender selection
    gender: {
      type: String,
      required: [true, "Gender is required."],
      enum: ["Male", "Female", "Other"],
    },

    // Hashed password — never store plain text
    password: {
      type: String,
      required: [true, "Password is required."],
      minlength: [8, "Password must be at least 8 characters."],
    },
  },
  {
    // Automatically add createdAt and updatedAt fields
    timestamps: true,
  }
);

/**
 * Pre-save hook: hash the password before saving to the database.
 * Only re-hashes if the password field has been modified.
 */
studentSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/**
 * Instance method: compare a plain-text password against the stored hash.
 * Used during login to verify credentials.
 */
studentSchema.methods.comparePassword = async function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

module.exports = mongoose.model("Student", studentSchema);
