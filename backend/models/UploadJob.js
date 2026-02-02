
const mongoose = require("mongoose");

const uploadJobSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  uploadedBy: { type: String, required: true },
  status: { type: String, enum: ["PROCESSING", "COMPLETED", "FAILED"], default: "PROCESSING" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UploadJob", uploadJobSchema);
