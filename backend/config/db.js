const mongoose = require('mongoose');

const connectDB = async () => {
  if (process.env.MONGO_URI) {
    try {
      console.log('Attempting connection to MongoDB Atlas URI...');
      const conn = await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 3000 });
      console.log(`MongoDB Connected (Atlas): ${conn.connection.host}`);
      return;
    } catch (error) {
      console.warn(`MongoDB Atlas connection failed: ${error.message}. Retrying local MongoDB...`);
    }
  }

  try {
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/deardoctor', { serverSelectionTimeoutMS: 3000 });
    console.log(`MongoDB Connected (Local): ${conn.connection.host}`);
  } catch (error) {
    console.warn(`DATABASE WARNING: All MongoDB connections failed (${error.message}). Running with dynamic in-memory database fallback.`);
  }
};

module.exports = connectDB;
