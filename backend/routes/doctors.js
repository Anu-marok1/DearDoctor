const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.get('/', async (req, res) => {
  try {
    const { specialty, city } = req.query;
    const filter = {};
    if (specialty) filter.specialty = specialty;
    if (city) filter.city = city;
    const docs = await dbHelper.findDoctors(filter);
    res.status(200).json({ success: true, data: docs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/info/specialties', async (req, res) => {
  const specialties = [
    { id: 'general', name: 'General Medicine', icon: '🩺' },
    { id: 'cardio', name: 'Cardiology', icon: '❤️' },
    { id: 'ortho', name: 'Orthopedics', icon: '🦴' },
    { id: 'pedia', name: 'Pediatrics', icon: '👶' },
    { id: 'derma', name: 'Dermatology', icon: '✨' },
    { id: 'gastro', name: 'Gastroenterology', icon: '🍏' },
    { id: 'eye', name: 'Ophthalmology', icon: '👁️' },
    { id: 'ent', name: 'ENT Specialist', icon: '👂' },
    { id: 'neuro', name: 'Neurology', icon: '🧠' },
    { id: 'dental', name: 'Dentistry', icon: '🦷' }
  ];
  res.status(200).json({ success: true, data: specialties });
});

router.get('/info/cities', async (req, res) => {
  const cities = ['Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Bangalore', 'Kolkata', 'Pune'];
  res.status(200).json({ success: true, data: cities });
});

router.get('/:id', async (req, res) => {
  try {
    const doc = await dbHelper.findUserById(req.params.id);
    if (!doc || doc.role !== 'doctor') {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    res.status(200).json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id/slots', async (req, res) => {
  const slots = [
    { time: '09:00 AM', status: 'available' },
    { time: '10:00 AM', status: 'available' },
    { time: '10:30 AM', status: 'booked' },
    { time: '11:00 AM', status: 'available' },
    { time: '02:00 PM', status: 'available' },
    { time: '03:00 PM', status: 'available' },
    { time: '04:00 PM', status: 'available' }
  ];
  res.status(200).json({ success: true, data: slots });
});

router.get('/:id/reviews', async (req, res) => {
  try {
    const reviews = await dbHelper.findReviewsByDoc(req.params.id);
    res.status(200).json({ success: true, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment, anon } = req.body;
    const review = await dbHelper.createReview({
      docId: req.params.id,
      patientName: anon ? 'Anonymous Patient' : req.user.name,
      rating: Number(rating),
      comment,
      anon: !!anon,
      date: new Date().toISOString().split('T')[0]
    });
    res.status(201).json({ success: true, message: 'Review posted successfully', data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/reviews/:reviewId', protect, async (req, res) => {
  try {
    const updated = await dbHelper.createReview({ ...req.body, _id: req.params.reviewId });
    res.status(200).json({ success: true, message: 'Review moderated successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/reviews/:reviewId', protect, async (req, res) => {
  try {
    await dbHelper.deleteReview(req.params.reviewId);
    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/verified', protect, async (req, res) => {
  try {
    const { verified } = req.body;
    const doc = await dbHelper.updateDoctorVerification(req.params.id, verified);
    res.status(200).json({ success: true, message: 'Doctor verification status updated', data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
