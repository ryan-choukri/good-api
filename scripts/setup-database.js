#!/usr/bin/env node

// MongoDB Database Setup Script for good-api
// This script creates the contacts collection with validation and indexes

console.log("📋 Setting up goodapi database...");

// Create contacts collection with validation
db.createCollection("contacts", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "message"],
      properties: {
        name: {
          bsonType: "string",
          description: "must be a string and is required",
        },
        email: {
          bsonType: "string",
          pattern: "^.+@.+\\..+$",
          description: "must be a valid email and is required",
        },
        message: {
          bsonType: "string",
          description: "must be a string and is required",
        },
        createdAt: {
          bsonType: "date",
          description: "must be a date",
        },
      },
    },
  },
});

// Create index on email for faster queries
db.contacts.createIndex({ email: 1 });

// Create index on createdAt for sorting
db.contacts.createIndex({ createdAt: -1 });

console.log("✅ Database setup complete!");
console.log("📊 Database stats:");
printjson(db.stats());
