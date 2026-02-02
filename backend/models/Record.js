
const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema(
  {
    uploadJobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UploadJob",
    },
    transactionId: { type: String, index: true },
    referenceNumber: { type: String, index: true },
    amount: Number,
    date: Date,
    source: {
      type: String,
      enum: ["UPLOAD", "SYSTEM"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Record", recordSchema);
