const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dosage: { type: String, required: true },
  freq: { type: String, required: true },
  duration: { type: String, required: true },
  instructions: { type: String }
});

const PrescriptionSchema = new mongoose.Schema({
  aptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorName: { type: String, required: true },
  specialty: { type: String, required: true },
  diagnosis: { type: String, required: true },
  medicines: [MedicineSchema],
  instructions: { type: String },
  followUp: { type: String },
  date: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Prescription', PrescriptionSchema);
