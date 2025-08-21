const express = require("express");
const router = express.Router();
const fileController = require("../controllers/fileController");
const multer = require("multer");
const path = require("path");

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Routes
router.post("/", upload.single("file"), fileController.uploadFile);
router.get("/:id/progress", fileController.getFileProgress);
router.get("/:id", fileController.getFileContent);
router.get("/", fileController.listFiles);
router.delete("/:id", fileController.deleteFile);
router.put("/:id", fileController.updateFile);

module.exports = router;
