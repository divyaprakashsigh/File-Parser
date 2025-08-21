const File = require("../models/File");
const fs = require("fs");
const path = require("path");

module.exports = {
  uploadFile: async (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ message: "No file uploaded" });

      const file = await File.create({
        filename: req.file.originalname,
        filePath: req.file.path,
      });

      // Simulate processing
      setTimeout(async () => {
        file.status = "ready";
        file.progress = 100;
        file.content = { message: "Parsed content placeholder" }; // Placeholder for parsed data
        await file.save();
      }, 2000);

      res.status(201).json({
        file_id: file._id,
        status: file.status,
        progress: file.progress,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  getFileProgress: async (req, res) => {
    try {
      const file = await File.findById(req.params.id);
      if (!file) return res.status(404).json({ message: "File not found" });

      res.json({
        file_id: file._id,
        status: file.status,
        progress: file.progress,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  getFileContent: async (req, res) => {
    try {
      const file = await File.findById(req.params.id);
      if (!file) return res.status(404).json({ message: "File not found" });

      if (file.status !== "ready") {
        return res.json({ message: "File upload or processing in progress. Please try again later." });
      }

      res.json({
        file_id: file._id,
        filename: file.filename,
        content: file.content,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  listFiles: async (req, res) => {
    try {
      const files = await File.find();
      res.json(files);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  deleteFile: async (req, res) => {
    try {
      const file = await File.findById(req.params.id);
      if (!file) return res.status(404).json({ message: "File not found" });

      if (fs.existsSync(file.filePath)) fs.unlinkSync(file.filePath);

      await file.deleteOne();

      res.json({ message: "File deleted successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  updateFile: async (req, res) => {
    try {
      const file = await File.findById(req.params.id);
      if (!file) return res.status(404).json({ message: "File not found" });

      file.filename = req.body.filename || file.filename;
      await file.save();

      res.json({
        file_id: file._id,
        filename: file.filename,
        status: file.status,
        progress: file.progress,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },
};
