const fs = require("fs");
const path = require("path");
const express = require("express");
const multer = require("multer");
const Popup = require("../models/Popup");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = `popup-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
    cb(null, safeName);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed."), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

// GET /api/popup/active - public endpoint for frontend
router.get("/active", async (req, res) => {
  try {
    const activePopup = await Popup.findOne({ isActive: true }).sort({
      createdAt: -1
    });
    return res.json({ success: true, popup: activePopup || null });
  } catch (error) {
    console.error("Fetch active popup error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /api/popup - admin list
router.get("/", async (req, res) => {
  try {
    const popups = await Popup.find().sort({ createdAt: -1 });
    return res.json({ success: true, popups });
  } catch (error) {
    console.error("Fetch popups error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// POST /api/popup - upload image & create popup
router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image to upload."
      });
    }

    const isActive = req.body.isActive !== "false";
    if (isActive) {
      await Popup.updateMany({ isActive: true }, { isActive: false });
    }

    const popup = await Popup.create({
      title: req.body.title || "",
      linkUrl: req.body.linkUrl || "",
      imageUrl: `/uploads/${req.file.filename}`,
      isActive
    });

    return res.status(201).json({
      success: true,
      message: "Popup uploaded successfully.",
      popup
    });
  } catch (error) {
    console.error("Create popup error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload popup."
    });
  }
});

// PATCH /api/popup/:id/toggle - toggle active state
router.patch("/:id/toggle", async (req, res) => {
  try {
    const popup = await Popup.findById(req.params.id);
    if (!popup) {
      return res.status(404).json({ success: false, message: "Popup not found." });
    }

    const nextActive = !popup.isActive;
    if (nextActive) {
      await Popup.updateMany({ isActive: true }, { isActive: false });
    }

    popup.isActive = nextActive;
    await popup.save();

    return res.json({ success: true, popup });
  } catch (error) {
    console.error("Toggle popup error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// DELETE /api/popup/:id - delete popup & uploaded file
router.delete("/:id", async (req, res) => {
  try {
    const popup = await Popup.findByIdAndDelete(req.params.id);
    if (!popup) {
      return res.status(404).json({ success: false, message: "Popup not found." });
    }

    if (popup.imageUrl && popup.imageUrl.startsWith("/uploads/")) {
      const filePath = path.join(uploadDir, path.basename(popup.imageUrl));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    return res.json({ success: true, message: "Popup deleted." });
  } catch (error) {
    console.error("Delete popup error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;

