require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

connectDB().then(() => {
  const mongoose = require('mongoose');
  if (mongoose.connection.readyState === 1) {
    const seedData = require('./config/seed');
    seedData();
  } else {
    console.log('Skipping MongoDB database seeding (connection offline).');
  }
});

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[HTTP] ${req.method} ${req.url} - body:`, req.body);
  next();
});

app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/doctors', require('./routes/doctors'));
app.use('/api/v1/appointments', require('./routes/appointments'));
app.use('/api/v1/prescriptions', require('./routes/prescriptions'));
app.use('/api/v1/reports', require('./routes/reports'));
app.use('/api/v1/payments', require('./routes/payments'));
app.use('/api/v1/pharmacy', require('./routes/pharmacy'));
app.use('/api/v1/telemedicine', require('./routes/telemedicine'));
app.use('/api/v1/notifications', require('./routes/notifications'));
app.use('/api/v1', require('./routes/analytics'));

app.use('/health', (req, res) => {
  res.json({ status: 'OK', message: 'DearDoctor Backend Server is healthy and running.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
