const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.post('/rooms', protect, async (req, res) => {
  try {
    const { doctorId } = req.body;
    const doc = await dbHelper.findUserById(doctorId);
    const room = await dbHelper.createTeleRoom({
      patientId: req.user._id,
      doctorId,
      docName: doc ? doc.name : 'Dr. Sneha Reddy',
      patientName: req.user.name,
      roomUrl: `https://meet.jit.si/medconnect-${Math.floor(100000 + Math.random() * 900000)}`
    });
    res.status(201).json({ success: true, message: 'Room created successfully', data: room });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/rooms/:roomId', protect, async (req, res) => {
  try {
    const rooms = await dbHelper.findTeleRooms();
    const room = rooms.find(r => r._id === req.params.roomId);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }
    res.status(200).json({ success: true, data: room });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/rooms/:roomId/end', protect, async (req, res) => {
  try {
    const rooms = await dbHelper.findTeleRooms();
    const room = rooms.find(r => r._id === req.params.roomId);
    if (room) {
      room.active = false;
    }
    res.status(200).json({ success: true, message: 'Call ended successfully', data: room });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/history', protect, async (req, res) => {
  try {
    const rooms = await dbHelper.findTeleRooms();
    const history = rooms.filter(r => r.patientId.toString() === req.user._id.toString());
    res.status(200).json({ success: true, data: history });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
