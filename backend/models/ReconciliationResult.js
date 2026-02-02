const mongoose = require("mongoose");

const reconciliationResultSchema = new mongoose.Schema({
  recordId: { type: mongoose.Schema.Types.ObjectId, ref: "Record", required: true },
  status: { type: String, enum: ["Matched", "Partial", "Duplicate", "Unmatched"], required: true },
  matchedRecordId: { type: mongoose.Schema.Types.ObjectId, ref: "Record" },
  differences: { type: Object }, // store fields that differ in partial match
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ReconciliationResult", reconciliationResultSchema);
