
const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema({
  recordId: { type: mongoose.Schema.Types.ObjectId, ref: "Record" },
  oldValue: { type: Object },
  newValue: { type: Object },
  user: { type: String, required: true },
  action: { type: String, required: true }, // e.g., "UPLOAD", "EDIT", "RECONCILE"
  source: { type: String, default: "SYSTEM" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AuditLog", auditLogSchema);
