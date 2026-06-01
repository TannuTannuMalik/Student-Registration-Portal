// =============================================
// server/server.js — Express Backend Server
// Entry point: initialises middleware and routes
// =============================================

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json()); // Parse incoming JSON request bodies

// ── Connect to MongoDB ──
connectDB();

// ── Routes ──
app.use("/api/students", studentRoutes);

// ── Health check endpoint ──
app.get("/", (req, res) => {
  res.json({ message: "Student Portal API is running." });
});

// ── Start server ──
app.listen(PORT, () => {
  console.log(`[Server] Running on http://localhost:${PORT}`);
});
