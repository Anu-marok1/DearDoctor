const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.get('/', protect, async (req, res) => {
  try {
    const list = await dbHelper.findNotifications(req.user._id);
    res.status(200).json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/mark-all-read', protect, async (req, res) => {
  try {
    await dbHelper.updateNotificationsMarkAllRead(req.user._id);
    res.status(200).json({ success: true, message: 'All notifications marked as read' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/read', protect, async (req, res) => {
  try {
    const notifs = await dbHelper.findNotifications(req.user._id);
    const item = notifs.find(n => n._id.toString() === req.params.id.toString());
    if (item) {
      item.read = true;
      if (dbHelper.isDbConnected && typeof item.save === 'function') {
        await item.save();
      }
    }
    res.status(200).json({ success: true, message: 'Notification marked as read', data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { type, title, msg, icon } = req.body;
    const notif = await dbHelper.createNotification({
      patientId: req.user._id,
      type,
      title,
      msg,
      icon: icon || '🔔',
      time: 'Just now'
    });
    res.status(201).json({ success: true, message: 'Notification created', data: notif });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    await dbHelper.deleteNotification(req.params.id);
    res.status(200).json({ success: true, message: 'Notification deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
