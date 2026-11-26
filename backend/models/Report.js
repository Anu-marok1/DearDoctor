const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['blood_test', 'xray', 'ecg', 'other'], default: 'other' },
  name: { type: String, required: true },
  lab: { type: String, required: true },
  date: { type: String, required: true },
  notes: { type: String },
  fileUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Report', ReportSchema);
