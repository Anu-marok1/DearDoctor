const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  title: { type: String, required: true },
  msg: { type: String, required: true },
  icon: { type: String, default: '🔔' },
  read: { type: Boolean, default: false },
  time: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Notification', NotificationSchema);
