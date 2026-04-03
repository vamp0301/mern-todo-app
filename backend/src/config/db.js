const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // connect using link from .env
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("Database connection failed");
    console.log(error.message);

    // stop server if error
    process.exit(1);
  }
};

module.exports = connectDB;