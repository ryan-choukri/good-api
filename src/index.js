import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { randomUUID } from "crypto";
import { Contact } from "./models/Contact.js";
import { Level } from "./models/Level.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/goodapi";
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("🗄️ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("🔥 Express backend running");
});

// Get all contacts
app.get("/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    console.log(`📋 Retrieved ${contacts.length} contacts`);

    res.json({
      success: true,
      count: contacts.length,
      contacts,
    });
  } catch (error) {
    console.error("❌ Database error:", error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Catch POST requests (RequestBin style)
app.post("/contact", async (req, res) => {
  try {
    console.log("📩 Incoming POST:");
    console.log(req.body);

    // Save to MongoDB
    const contact = new Contact(req.body);
    const savedContact = await contact.save();

    console.log("💾 Saved to database:", savedContact._id);

    res.json({
      success: true,
      received: req.body,
      saved: true,
      id: savedContact._id,
    });
  } catch (error) {
    console.error("❌ Database error:", error);

    res.status(400).json({
      success: false,
      error: error.message,
      received: req.body,
    });
  }
});

const createGetLevelHandler = async (req, res) => {
  try {
    const levels = await Level.find().sort({ createdAt: -1 });
    console.log(`🎮 Retrieved ${levels.length} levels`);

    res.json({
      success: true,
      count: levels.length,
      levels,
    });
  } catch (error) {
    console.error("❌ Database error:", error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// Get all levels
app.get("/levels/", createGetLevelHandler);
app.get("/levels", createGetLevelHandler);

// Create level handler function
const createLevelHandler = async (req, res) => {
  try {
    console.log("🎮 Incoming level creation:");
    //add fake delay of 1 second to simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // Generate unique level ID if not provided
    if (!req.body.id) {
      req.body.id = `level_user_${Date.now()}`;
    }

    // Mark as user created
    req.body.isUserCreated = true;
    // The actual id in the body is fix cause is juste an identifier for the level
    // change it by a unique value to avoid duplicates in the DB
    req.body.id = `level_${randomUUID()}`;
    // Set shortTitle same as title but trimed max 15 char
    req.body.shortTitle = req.body.title.substring(0, 15);

    // Save to MongoDB
    const level = new Level(req.body);
    const savedLevel = await level.save();

    console.log("💾 Level saved to database:", savedLevel._id);

    res.json({
      success: true,
      received: req.body,
      saved: true,
      levelId: savedLevel.id,
      mongoId: savedLevel._id,
      message: "Level created and saved successfully",
    });
  } catch (error) {
    console.error("❌ Level creation error:", error);

    res.status(400).json({
      success: false,
      error: error.message,
      received: req.body,
    });
  }
};

// Create level endpoints (both with and without trailing slash)
app.post("/createlevel", createLevelHandler);
app.post("/createlevel/", createLevelHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
