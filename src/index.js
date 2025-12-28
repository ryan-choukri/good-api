import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Contact } from './models/Contact.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/goodapi';
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('🗄️ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.send('🔥 Express backend running');
});

// Get all contacts
app.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    console.log(`📋 Retrieved ${contacts.length} contacts`);

    res.json({
      success: true,
      count: contacts.length,
      contacts,
    });
  } catch (error) {
    console.error('❌ Database error:', error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Catch POST requests (RequestBin style)
app.post('/contact', async (req, res) => {
  try {
    console.log('📩 Incoming POST:');
    console.log(req.body);

    // Save to MongoDB
    const contact = new Contact(req.body);
    const savedContact = await contact.save();

    console.log('💾 Saved to database:', savedContact._id);

    res.json({
      success: true,
      received: req.body,
      saved: true,
      id: savedContact._id,
    });
  } catch (error) {
    console.error('❌ Database error:', error);

    res.status(400).json({
      success: false,
      error: error.message,
      received: req.body,
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
