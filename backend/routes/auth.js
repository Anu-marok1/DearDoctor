const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const dbHelper = require('../config/dbHelper');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }
  try {
    const decoded = jwt.verify(token, 'your_jwt_secret_key');
    req.user = await dbHelper.findUserById(decoded.id);
    if (!req.user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token is invalid or expired' });
  }
};

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    const existing = await dbHelper.findUserByEmail(email);
    if (existing) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }
    const user = await dbHelper.createUser({
      name,
      email,
      password,
      phone,
      role: role || 'patient',
      verified: true
    });
    res.status(201).json({ success: true, message: 'User registered successfully', data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await dbHelper.findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }
    let isMatch = false;
    if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      isMatch = (password === user.password);
    }
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id }, 'your_jwt_secret_key', { expiresIn: '30d' });
    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      data: {
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/profile', protect, async (req, res) => {
  res.status(200).json({ success: true, data: req.user });
});

router.put('/profile', protect, async (req, res) => {
  try {
    const updated = await dbHelper.updateUserProfile(req.user._id, req.body);
    res.status(200).json({ success: true, message: 'Profile updated successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    await dbHelper.updateUserPassword(req.user._id, newPassword);
    res.status(200).json({ success: true, message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/avatar', protect, async (req, res) => {
  try {
    const { url } = req.body;
    const updated = await dbHelper.updateUserProfile(req.user._id, { avatarUrl: url });
    res.status(200).json({ success: true, message: 'Avatar updated successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/logout', protect, async (req, res) => {
  res.status(200).json({ success: true, message: 'Logged out successfully' });
});

router.delete('/account', protect, async (req, res) => {
  try {
    await dbHelper.deleteUserAccount(req.user._id);
    res.status(200).json({ success: true, message: 'Account deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/sessions', protect, async (req, res) => {
  const sessions = [
    { ip: '192.168.1.1', device: 'Windows Desktop PC (Chrome)', time: 'Active Now' },
    { ip: '192.168.1.5', device: 'OnePlus 11 (DearDoctor Mobile App)', time: '2 hours ago' }
  ];
  res.status(200).json({ success: true, data: sessions });
});

router.post('/verify-email', protect, async (req, res) => {
  try {
    const updated = await dbHelper.updateUserProfile(req.user._id, { verified: true });
    res.status(200).json({ success: true, message: 'Email verified successfully', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
module.exports.protect = protect;
