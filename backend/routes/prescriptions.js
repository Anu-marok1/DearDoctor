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
    const rxs = await dbHelper.findPrescriptions(query);
    res.status(200).json({ success: true, data: rxs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const rx = await dbHelper.findPrescriptionById(req.params.id);
    if (!rx) {
      return res.status(404).json({ success: false, message: 'Prescription not found' });
    }
    res.status(200).json({ success: true, data: rx });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    if (req.user.role !== 'doctor') {
      return res.status(403).json({ success: false, message: 'Only medical practitioners can issue prescriptions' });
    }
    const { aptId, patientId, diagnosis, medicines, instructions, followUp } = req.body;
    const rx = await dbHelper.createPrescription({
      aptId,
      patientId,
      doctorId: req.user._id,
      doctorName: req.user.name,
      specialty: req.user.qualification,
      diagnosis,
      medicines,
      instructions,
      followUp
    });
    res.status(201).json({ success: true, message: 'Prescription issued successfully', data: rx });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const updated = await dbHelper.updatePrescription(req.params.id, req.body);
    res.status(200).json({ success: true, message: 'Prescription updated successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    await dbHelper.deletePrescription(req.params.id);
    res.status(200).json({ success: true, message: 'Prescription record deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
