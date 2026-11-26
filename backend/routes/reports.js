const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.get('/', protect, async (req, res) => {
  try {
    const reports = await dbHelper.findReports(req.user._id);
    res.status(200).json({ success: true, data: reports });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const report = await dbHelper.findReportById(req.params.id);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }
    res.status(200).json({ success: true, data: report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { type, name, lab, notes, date } = req.body;
    const report = await dbHelper.createReport({
      patientId: req.user._id,
      type,
      name,
      lab,
      date: date || new Date().toISOString().split('T')[0],
      notes: notes || ''
    });
    
    await dbHelper.createNotification({
      patientId: req.user._id,
      type: 'report',
      title: 'Lab Report Uploaded',
      msg: `Your report "${name}" has been processed and saved securely in MedConnect Cloud.`,
      icon: '📋',
      time: 'Just now'
    });

    res.status(201).json({ success: true, message: 'Report registered successfully', data: report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const updated = await dbHelper.updateReport(req.params.id, req.body);
    res.status(200).json({ success: true, message: 'Report updated successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    await dbHelper.deleteReport(req.params.id);
    res.status(200).json({ success: true, message: 'Report deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
