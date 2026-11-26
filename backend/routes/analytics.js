const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.get('/analytics/spends', protect, async (req, res) => {
  const data = [
    { label: 'Jan', value: 1200 },
    { label: 'Feb', value: 800 },
    { label: 'Mar', value: 2400 },
    { label: 'Apr', value: 1500 },
    { label: 'May', value: 3100 },
    { label: 'Jun', value: 1800 },
    { label: 'Jul', value: 2500 }
  ];
  res.status(200).json({ success: true, data });
});

router.get('/analytics/categories', protect, async (req, res) => {
  const data = [
    { name: 'Consultation Fees', value: 4500, percent: 55, color: 'var(--primary)' },
    { name: 'Medicines (Pharmacy)', value: 2800, percent: 34, color: 'var(--amber-500)' },
    { name: 'Diagnostic Lab Tests', value: 900, percent: 11, color: 'var(--rose-500)' }
  ];
  res.status(200).json({ success: true, data });
});

router.get('/admin/stats', protect, async (req, res) => {
  const doctors = await dbHelper.findDoctors({});
  const stats = {
    totalPatients: 8420,
    totalDoctors: doctors.length,
    activeRooms: 4,
    flaggedReviews: 1
  };
  res.status(200).json({ success: true, data: stats });
});

router.get('/admin/doctors/pending', protect, async (req, res) => {
  const doctors = await dbHelper.findDoctors({});
  const pending = doctors.filter(d => !d.verified);
  res.status(200).json({ success: true, data: pending });
});

router.get('/admin/reviews/flagged', protect, async (req, res) => {
  try {
    const list = await dbHelper.findFlaggedReviews();
    res.status(200).json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/admin/reviews/:reviewId/approve', protect, async (req, res) => {
  try {
    const approved = await dbHelper.updateReviewApprove(req.params.reviewId);
    res.status(200).json({ success: true, message: 'Review approved successfully', data: approved });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
