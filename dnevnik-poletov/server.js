require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const flightsRouter = require('./routes/flights');

const YAML = require('yamljs');
const path = require('path');

const app = express();


// Middleware
app.use(express.json());



// Routes
app.use('/api/flights', flightsRouter);

const port = process.env.PORT || 4001;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/flightsdb';

async function startServer() {
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}

startServer();
