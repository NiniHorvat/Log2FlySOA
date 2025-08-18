const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  location: String,
  weatherForecast: String,  // tukaj bomo dodali vremensko napoved
});

module.exports = mongoose.model('Event', EventSchema);
