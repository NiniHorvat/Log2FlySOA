const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // za branje JSON iz bodyja

// Poveži se na MongoDB (spremeni povezavo na tvojo bazo)
mongoose.connect('mongodb://localhost:27017/aeroklub', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on('error', (error) => console.error(error));
db.once('open', () => console.log('Povezano na MongoDB'));

// Sheme in modeli za MongoDB
const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  location: String,
  weatherForecast: String,  // za vreme (lahko dodaš pozneje)
});
const Event = mongoose.model('Event', eventSchema);

const newsSchema = new mongoose.Schema({
  title: String,
  content: String,
  date: Date,
});
const News = mongoose.model('News', newsSchema);

// API Endpoints

// EVENTS
app.get('/api/events', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/events', async (req, res) => {
  const event = new Event(req.body);
  try {
    const newEvent = await event.save();
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.put('/api/events/:id', async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedEvent) return res.status(404).json({ message: 'Dogodek ni najden' });
    res.json(updatedEvent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete('/api/events/:id', async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    if (!deletedEvent) return res.status(404).json({ message: 'Dogodek ni najden' });
    res.json({ message: 'Dogodek izbrisan' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// NEWS
app.get('/api/news', async (req, res) => {
  try {
    const news = await News.find();
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/news', async (req, res) => {
  const newsItem = new News(req.body);
  try {
    const newNews = await newsItem.save();
    res.status(201).json(newNews);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.put('/api/news/:id', async (req, res) => {
  try {
    const updatedNews = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedNews) return res.status(404).json({ message: 'Novica ni najdena' });
    res.json(updatedNews);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete('/api/news/:id', async (req, res) => {
  try {
    const deletedNews = await News.findByIdAndDelete(req.params.id);
    if (!deletedNews) return res.status(404).json({ message: 'Novica ni najdena' });
    res.json({ message: 'Novica izbrisana' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Strežnik teče na http://localhost:${PORT}`);
});
