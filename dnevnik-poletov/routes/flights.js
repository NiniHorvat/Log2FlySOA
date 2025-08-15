const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight'); 

// --- 2x GET ---
// GET /api/flights - vrne vse polete (filter po statusu in datumu)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.date) filter.date = new Date(req.query.date);

    const flights = await Flight.find(filter);
    res.json(flights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/flights/:id - vrne en polet po ID-ju
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Flight not found' });
    res.json(flight);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- 2x POST ---
// POST /api/flights - doda en polet
router.post('/', async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.status(201).json(flight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /api/flights/bulk - doda več poletov hkrati (array poletov v telesu)
router.post('/bulk', async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Expected an array of flights' });
    }
    const flights = await Flight.insertMany(req.body);
    res.status(201).json(flights);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// --- 2x PUT ---
// PUT /api/flights/:id - posodobi cel polet (vse podatke)
router.put('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!flight) return res.status(404).json({ message: 'Flight not found' });
    res.json(flight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/flights/:id/status - posodobi samo status poleta
router.put('/:id/status', async (req, res) => {
  try {
    if (!req.body.status) {
      return res.status(400).json({ message: 'Status is required' });
    }
    const flight = await Flight.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!flight) return res.status(404).json({ message: 'Flight not found' });
    res.json(flight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// --- 2x DELETE ---
// DELETE /api/flights/:id - izbriše polet iz baze
router.delete('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndDelete(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Flight not found' });
    res.json({ message: 'Flight deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// DELETE /api/flights/reset-status/:id - resetira status na 'scheduled'
router.delete('/reset-status/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(req.params.id, { status: 'scheduled' }, { new: true });
    if (!flight) return res.status(404).json({ message: 'Flight not found' });
    res.json({ message: 'Flight status reset to scheduled', flight });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
