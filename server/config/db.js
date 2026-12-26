const dns = require("dns");
const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URL;

  if (!mongoUri) {
    throw new Error("MONGODB_URL is not defined in server/.env");
  }

  // Use public DNS servers so mongodb+srv SRV lookups succeed on networks that block local SRV DNS
  dns.setServers(["8.8.8.8", "1.1.1.1"]);

  const conn = await mongoose.connect(mongoUri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
};

module.exports = connectDB;

