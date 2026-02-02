
const Record = require("../models/Record");
const ReconciliationResult = require("../models/ReconciliationResult");

async function reconcile(uploadJobId) {
  const records = await Record.find({ uploadJobId });
  
  const processed = new Set();

  for (let i = 0; i < records.length; i++) {
    const r1 = records[i];

    // Skip if already marked as duplicate
    if (processed.has(r1._id.toString())) continue;

    // Check for duplicates
    const duplicates = records.filter(r => r.transactionId === r1.transactionId);
    if (duplicates.length > 1) {
      for (let dup of duplicates) {
        processed.add(dup._id.toString());
        await ReconciliationResult.create({
          recordId: dup._id,
          status: "Duplicate"
        });
      }
      continue;
    }

    // Check for exact match (Transaction ID + Amount)
    let exactMatch = records.find(r => 
      r.transactionId === r1.transactionId &&
      r.amount === r1.amount &&
      r._id.toString() !== r1._id.toString()
    );

    if (exactMatch) {
      await ReconciliationResult.create({
        recordId: r1._id,
        status: "Matched",
        matchedRecordId: exactMatch._id
      });
      continue;
    }

    // Check for partial match (Reference Number + amount ±2%)
    let partialMatch = records.find(r =>
      r.referenceNumber === r1.referenceNumber &&
      Math.abs(r.amount - r1.amount) / r1.amount <= 0.02 &&
      r._id.toString() !== r1._id.toString()
    );

    if (partialMatch) {
      const differences = {};
      if (r1.transactionId !== partialMatch.transactionId) differences.transactionId = { old: r1.transactionId, new: partialMatch.transactionId };
      if (r1.amount !== partialMatch.amount) differences.amount = { old: r1.amount, new: partialMatch.amount };

      await ReconciliationResult.create({
        recordId: r1._id,
        status: "Partial",
        matchedRecordId: partialMatch._id,
        differences
      });
      continue;
    }

    // Otherwise unmatched
    await ReconciliationResult.create({
      recordId: r1._id,
      status: "Unmatched"
    });
  }

  return { message: "Reconciliation complete" };
}

module.exports = { reconcile };
