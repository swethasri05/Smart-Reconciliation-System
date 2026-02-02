
const csv = require("csv-parser");
const fs = require("fs");
const Record = require("../models/Record");
const UploadJob = require("../models/UploadJob");

module.exports = async function processFile(filePath, uploadJobId) {
  let count = 0;

  fs.createReadStream(filePath)
    .pipe(csv())
    .on("data", async (row) => {
      count++;
      await Record.create({
        uploadJobId,
        transactionId: row.TransactionID,
        referenceNumber: row.ReferenceNumber,
        amount: Number(row.Amount),
        date: new Date(row.Date),
        source: "UPLOAD",
      });
    })
    .on("end", async () => {
      await UploadJob.findByIdAndUpdate(uploadJobId, {
        status: "COMPLETED",
        totalRecords: count,
      });
      console.log("File processing completed");
    })
    .on("error", async () => {
      await UploadJob.findByIdAndUpdate(uploadJobId, {
        status: "FAILED",
      });
    });
};
