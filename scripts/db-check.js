#!/usr/bin/env node

import mongoose from "mongoose";
import { Contact } from "../src/models/Contact.js";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/goodapi";

async function checkDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log("🗄️ Connected to MongoDB");

    // Check if contacts collection exists
    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();
    console.log(
      "📋 Available collections:",
      collections.map((c) => c.name)
    );

    // Count existing contacts
    const contactCount = await Contact.countDocuments();
    console.log(`📊 Total contacts in database: ${contactCount}`);

    // Show recent contacts (if any)
    if (contactCount > 0) {
      const recentContacts = await Contact.find()
        .sort({ createdAt: -1 })
        .limit(5);
      console.log("🕒 Recent contacts:");
      recentContacts.forEach((contact, index) => {
        console.log(
          `  ${index + 1}. ${contact.name} (${
            contact.email
          }) - ${contact.createdAt.toLocaleDateString()}`
        );
      });
    }

    // Check indexes
    const indexes = await Contact.collection.indexes();
    console.log(
      "📇 Database indexes:",
      indexes.map((idx) => idx.name)
    );

    console.log("✅ Database check complete!");
  } catch (error) {
    console.error("❌ Database check failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

checkDatabase();
