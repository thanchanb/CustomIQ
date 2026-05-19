const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
  hash: { type: String, required: true, unique: true },
  containerId: { type: String, required: true },
  origin: { type: String, required: true },
  destination: { type: String, required: true },
  hsCode: { type: String, required: true },
  weight: { type: String },
  declaredValue: { type: String },
  status: { type: String, default: 'Pending Verification' },
  submittedBy: { type: String },
  walletAddress: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Shipment', shipmentSchema);
