const mongoose = require('mongoose');

const verificationSchema = new mongoose.Schema({
  shipmentHash: { type: String, required: true },
  containerId: { type: String },
  verifiedBy: { type: String },
  verifierEmail: { type: String },
  result: { type: String, enum: ['Cleared', 'Rejected', 'Pending'], default: 'Pending' },
  remarks: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Verification', verificationSchema);
