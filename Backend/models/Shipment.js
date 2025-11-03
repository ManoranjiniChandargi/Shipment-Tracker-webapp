const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  carrier: { type: String, required: true },
  destination: { type: String, required: true },
  eta: { type: String, required: true },
  status: { type: String, required: true },
});

module.exports = mongoose.model('Shipment', shipmentSchema);
