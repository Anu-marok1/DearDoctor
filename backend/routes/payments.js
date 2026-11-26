const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.get('/history', protect, async (req, res) => {
  try {
    const history = await dbHelper.findPayments(req.user._id);
    res.status(200).json({ success: true, data: history });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/stats/summary', protect, async (req, res) => {
  try {
    const history = await dbHelper.findPayments(req.user._id);
    const totalSpent = history.reduce((sum, p) => p.status === 'success' ? sum + p.amount : sum, 0);
    const appointmentSpends = history.filter(p => p.type === 'appointment' && p.status === 'success').reduce((sum, p) => sum + p.amount, 0);
    const pharmacySpends = history.filter(p => p.type === 'pharmacy' && p.status === 'success').reduce((sum, p) => sum + p.amount, 0);
    
    res.status(200).json({
      success: true,
      data: {
        totalSpent,
        appointmentSpends,
        pharmacySpends,
        transactionCount: history.length
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const pay = await dbHelper.findPaymentById(req.params.id);
    if (!pay) {
      return res.status(404).json({ success: false, message: 'Transaction record not found' });
    }
    res.status(200).json({ success: true, data: pay });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/initiate', protect, async (req, res) => {
  try {
    const { type, desc, amount, method } = req.body;
    const payment = await dbHelper.createPayment({
      patientId: req.user._id,
      type,
      desc,
      amount: Number(amount),
      method,
      status: 'success',
      txn: 'TXN' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString().split('T')[0]
    });
    res.status(201).json({ success: true, message: 'Payment successfully processed', data: payment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/refund', protect, async (req, res) => {
  try {
    const updated = await dbHelper.updatePaymentRefund(req.params.id);
    res.status(200).json({ success: true, message: 'Refund processed successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
