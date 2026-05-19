const mongoose = require('mongoose');
const { MONGODB_URI } = require('./env');

const connectDB = async () => {
  try {
    if (!MONGODB_URI) {
      console.warn('⚠️ MONGODB_URI is not defined. Skipping database connection.');
      return;
    }
    const conn = await mongoose.connect(MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // Do not exit process to allow mock data fallback
    console.warn('⚠️ Falling back to mock data modes due to DB connection failure.');
  }
};

module.exports = connectDB;
