const express = require('express');
const router = express.Router();
const dbHelper = require('../config/dbHelper');
const { protect } = require('./auth');

router.get('/medicines', async (req, res) => {
  try {
    const meds = await dbHelper.findMedicines();
    res.status(200).json({ success: true, data: meds });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/medicines/:id', async (req, res) => {
  try {
    const med = await dbHelper.findMedicineById(req.params.id);
    if (!med) {
      return res.status(404).json({ success: false, message: 'Medicine not found' });
    }
    res.status(200).json({ success: true, data: med });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/medicines', protect, async (req, res) => {
  try {
    const med = await dbHelper.createMedicine(req.body);
    res.status(201).json({ success: true, message: 'Medicine added to catalog', data: med });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/medicines/:id', protect, async (req, res) => {
  try {
    const updated = await dbHelper.updateMedicine(req.params.id, req.body);
    res.status(200).json({ success: true, message: 'Medicine updated successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/medicines/:id', protect, async (req, res) => {
  try {
    await dbHelper.deleteMedicine(req.params.id);
    res.status(200).json({ success: true, message: 'Medicine removed from catalog' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/orders', protect, async (req, res) => {
  try {
    const orders = await dbHelper.findOrders(req.user._id);
    res.status(200).json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/orders', protect, async (req, res) => {
  try {
    const { items, total } = req.body;
    const order = await dbHelper.createOrder({
      patientId: req.user._id,
      items,
      total: Number(total),
      status: 'shipped',
      date: new Date().toISOString().split('T')[0],
      delivery: 'Delivery expected in 2 days'
    });

    await dbHelper.createPayment({
      patientId: req.user._id,
      type: 'pharmacy',
      desc: `Pharmacy purchase (Order #${order._id.toString().slice(-4).toUpperCase()})`,
      amount: Number(total),
      method: 'Card',
      status: 'success',
      txn: 'TXN' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString().split('T')[0]
    });

    await dbHelper.createNotification({
      patientId: req.user._id,
      type: 'delivery',
      title: 'Order Dispatched',
      msg: `Your pharmacy order totaling ₹${total} is shipped and on the way!`,
      icon: '📦',
      time: 'Just now'
    });

    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
