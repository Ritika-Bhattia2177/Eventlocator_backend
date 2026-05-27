const mongoose = require('mongoose');
const User = require('../models/User');
const Event = require('../models/Event');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(uri, {
      dbName: process.env.MONGO_DB_NAME || undefined,
    });

    await Promise.all([
      User.createCollection(),
      Event.createCollection(),
      User.syncIndexes(),
      Event.syncIndexes(),
    ]);

    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
