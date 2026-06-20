// connects to mongodb using the URI from our .env file
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('Error connecting to MongoDB:', err.message);
    // if we can't connect to the db there's no point running the server
    process.exit(1);
  }
};

module.exports = connectDB;
