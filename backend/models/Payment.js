const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['appointment', 'pharmacy'], required: true },
  desc: { type: String, required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['UPI', 'Card', 'Wallet', 'COD'], default: 'UPI' },
  status: { type: String, enum: ['success', 'pending', 'failed', 'refunded'], default: 'success' },
  txn: { type: String },
  date: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Payment', PaymentSchema);
