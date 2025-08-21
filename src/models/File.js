const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema(
  {
    filename: String,
    filePath: String,
    status: { type: String, default: "uploading" },
    progress: { type: Number, default: 0 },
    content: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("File", FileSchema);
