const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mfg: { type: String, required: true },
  price: { type: Number, required: true },
  pack: { type: String, required: true },
  rx: { type: Boolean, default: false },
  stock: { type: Boolean, default: true },
  icon: { type: String, default: '💊' },
  image: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Medicine', MedicineSchema);
