const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.get('/', protect, async (req, res) => {
  try {
    const query = {};
    if (req.user.role === 'patient') {
      query.patientId = req.user._id;
    } else {
      query.doctorId = req.user._id;
    }
    const apts = await dbHelper.findAppointments(query);
    res.status(200).json({ success: true, data: apts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/slots/availability', async (req, res) => {
  const schedule = {
    monday: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
    tuesday: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
    wednesday: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
    thursday: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
    friday: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']
  };
  res.status(200).json({ success: true, data: schedule });
});

router.get('/:id', protect, async (req, res) => {
  try {
    const apt = await dbHelper.findAppointmentById(req.params.id);
    if (!apt) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    res.status(200).json({ success: true, data: apt });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { doctorId, date, time, type, symptoms } = req.body;
    const doc = await dbHelper.findUserById(doctorId);
    if (!doc) {
      return res.status(400).json({ success: false, message: 'Invalid doctor selected' });
    }
    const apt = await dbHelper.createAppointment({
      patientId: req.user._id,
      doctorId,
      date,
      time,
      type,
      symptoms: symptoms || '',
      clinic: doc.clinic || 'DearDoctor Clinic',
      status: 'confirmed'
    });
    
    await dbHelper.createPayment({
      patientId: req.user._id,
      type: 'appointment',
      desc: `Consultation fee — ${doc.name}`,
      amount: doc.fee || 500,
      method: 'Card',
      status: 'success',
      txn: 'TXN' + Math.floor(100000 + Math.random() * 900000),
      date: date
    });

    await dbHelper.createNotification({
      patientId: req.user._id,
      type: 'reminder',
      title: 'Appointment Booked',
      msg: `Your appointment with ${doc.name} is scheduled for ${date} at ${time}`,
      icon: '📅',
      time: 'Just now'
    });

    res.status(201).json({ success: true, message: 'Appointment booked successfully', data: apt });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/reschedule', protect, async (req, res) => {
  try {
    const { date, time } = req.body;
    const apt = await dbHelper.findAppointmentById(req.params.id);
    if (!apt) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    apt.date = date;
    apt.time = time;
    if (dbHelper.isDbConnected && typeof apt.save === 'function') {
      await apt.save();
    }
    res.status(200).json({ success: true, message: 'Appointment rescheduled successfully', data: apt });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const apt = await dbHelper.findAppointmentById(req.params.id);
    if (!apt) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    apt.status = 'cancelled';
    if (dbHelper.isDbConnected && typeof apt.save === 'function') {
      await apt.save();
    }
    res.status(200).json({ success: true, message: 'Appointment cancelled successfully', data: apt });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const apt = await dbHelper.findAppointmentById(req.params.id);
    if (!apt) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    apt.status = status;
    if (dbHelper.isDbConnected && typeof apt.save === 'function') {
      await apt.save();
    }
    res.status(200).json({ success: true, message: 'Appointment status updated', data: apt });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    await dbHelper.deleteAppointment(req.params.id);
    res.status(200).json({ success: true, message: 'Appointment record deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
