// Uvozi mongoose in model Event
const express = require('express');
const mongoose = require('mongoose');
const Event = require('../models/Event'); // prilagodi pot do tvojega Event modela

const app = express();
const PORT = 4000;

// Povezava na MongoDB
const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/aeroklub';
mongoose.connect(mongoUrl, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Preveri povezavo (enkrat ob zagonu)
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => console.log('Povezano na MongoDB v serverless funkciji'));

// Serverless handler
export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      // Pridobi vse dogodke
      const events = await Event.find();

      // Preprosta statistika: število dogodkov po lokacijah
      const stats = {};
      events.forEach(event => {
        stats[event.location] = (stats[event.location] || 0) + 1;
      });

      res.status(200).json({
        totalEvents: events.length,
        eventsPerLocation: stats,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}


//zaženi server ki simulira Vercel serverless funkcije z vercel dev 
//prikaži http://localhost:3000/api/eventStats