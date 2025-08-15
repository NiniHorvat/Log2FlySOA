const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  date: { type: Date, required: true },           // Datum poleta
  takeoffTime: { type: String, required: true },  // VZLET OB (npr. "14:30")
  landingTime: { type: String, required: true },  // PRISTANEK OB (npr. "16:00")
  airplane: { type: String, required: true },     // LETALO
  passengers: { type: Number, required: true },   // ŠTEVILO POTNIKOV
  airport: { type: String, required: true },      // LETALIŠČE
  purpose: { type: String, required: true },      // Namen poleta
  status: { type: String, default: 'scheduled' }
}, { timestamps: true });

module.exports = mongoose.model('Flight', flightSchema);
