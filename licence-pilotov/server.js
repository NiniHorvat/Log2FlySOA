const express = require('express');
const License = require('./models/License');
require('dotenv').config();
require('./db');

const app = express();
app.use(express.json());

app.get('/api/licenses', async (req, res) => {
  try {
    const licenses = await License.find({ archived: false });
    res.json(licenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/licenses/:id', async (req, res) => {
  try {
    const license = await License.findById(req.params.id);
    if (!license) return res.status(404).json({ error: 'License not found' });
    res.json(license);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/licenses', async (req, res) => {
  try {
    const license = new License(req.body);
    await license.save();
    res.status(201).json(license);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/licenses/bulk', async (req, res) => {
  try {
    await License.insertMany(req.body);
    res.status(201).json({ message: 'Bulk insert successful' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/licenses/:id', async (req, res) => {
  try {
    const license = await License.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!license) return res.status(404).json({ error: 'License not found' });
    res.json(license);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


app.put('/api/licenses/:id/update-type', async (req, res) => {
  try {
    const { licenseType } = req.body;
    if (!licenseType) {
      return res.status(400).json({ error: 'Missing licenseType in request body' });
    }

    const license = await License.findByIdAndUpdate(
      req.params.id,
      { licenseType },
      { new: true }
    );

    if (!license) {
      return res.status(404).json({ error: 'License not found' });
    }

    res.json(license);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



app.delete('/api/licenses/:id', async (req, res) => {
  try {
    const license = await License.findByIdAndDelete(req.params.id);
    if (!license) return res.status(404).json({ error: 'License not found' });
    res.json({ message: 'License deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/licenses/archive/:id', async (req, res) => {
  try {
    const license = await License.findByIdAndUpdate(req.params.id, { archived: true }, { new: true });
    if (!license) return res.status(404).json({ error: 'License not found' });
    res.json({ message: 'License archived' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 4007;
app.listen(PORT, () => console.log(`License service running on port ${PORT}`));
