const express = require('express');
const router = express.Router();
const Shipment = require('../models/Shipment');

// Add new shipment
router.post('/', async (req, res) => {
  try {
    const shipment = new Shipment(req.body);
    await shipment.save();
    res.status(201).json({ message: 'Shipment saved', shipment });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get shipment by ID
router.get('/:id', async (req, res) => {
  try {
    const shipment = await Shipment.findOne({ id: req.params.id });
    if (!shipment) return res.status(404).json({ error: 'Shipment not found' });
    res.json(shipment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
