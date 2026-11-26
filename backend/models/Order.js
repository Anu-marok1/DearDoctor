const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ type: String, required: true }],
  total: { type: Number, required: true },
  status: { type: String, default: 'shipped' }, // shipped, delivered, cancelled
  date: { type: String, required: true },
  delivery: { type: String, default: '2 days from now' }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
