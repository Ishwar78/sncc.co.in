const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const adminRoutes = require("./routes/adminRoutes");
const popupRoutes = require("./routes/popupRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "SNCC API is running" });
});

app.use("/api/admin", adminRoutes);
app.use("/api/popup", popupRoutes);

const seedDefaultAdmin = async () => {
  const defaultEmail = "admin@sncc.co.in";
  const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || "Snccadmin@1234#";

  const existing = await Admin.findOne({ email: defaultEmail });
  if (!existing) {
    await Admin.create({
      email: defaultEmail,
      password: defaultPassword,
      role: "admin"
    });
    console.log(`Default admin seeded: ${defaultEmail}`);
  } else {
    console.log(`Default admin already exists: ${defaultEmail}`);
  }
};

const PORT = process.env.PORT || 5085;

const startServer = async () => {
  try {
    await connectDB();
    await seedDefaultAdmin();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();

