// =============================================
// server/config/db.js — MongoDB Connection
// Uses Mongoose to connect to the database
// =============================================

const mongoose = require("mongoose");

/**
 * Establishes a connection to MongoDB using the URI from environment variables.
 * Exits the process if the connection cannot be established.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[DB] Connection error: ${error.message}`);
    process.exit(1); // Fatal — cannot run without database
  }
};

module.exports = connectDB;
