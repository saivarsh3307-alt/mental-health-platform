// config/db.js — MongoDB Connection
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mentalhealth';

  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (uri.includes('localhost')) {
      const fallbackUri = uri.replace('localhost', '127.0.0.1');
      try {
        const conn = await mongoose.connect(fallbackUri);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        return;
      } catch (fallbackError) {
        console.error(`❌ MongoDB fallback error: ${fallbackError.message}`);
      }
    }

    console.error(`❌ MongoDB Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
