
const fs = require("fs");
const csv = require("csv-parser");
const path = require("path");
const crypto = require("crypto");
const Record = require("../models/Record");
const UploadJob = require("../models/UploadJob");
const { reconcile } = require("../services/reconciliationService");

exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Save UploadJob
    const uploadJob = await UploadJob.create({
      fileName: req.file.originalname,
      uploadedBy: "Analyst1", // hardcoded for now
      status: "PROCESSING"
    });

    const results = [];
    const filePath = path.join(__dirname, "..", req.file.path);

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", async () => {
        // Save records to DB
        for (let record of results) {
          await Record.create({
            uploadJobId: uploadJob._id,
            transactionId: record.TransactionID || record.transactionId,
            amount: parseFloat(record.Amount || 0),
            referenceNumber: record.ReferenceNumber || record.referenceNumber,
            date: record.Date || new Date(),
            source: "UPLOAD"
          });
        }

        uploadJob.status = "COMPLETED";
        await uploadJob.save();

        

        res.json({
          message: "File uploaded and processed successfully",
          records: results.length
        });
      });
    await reconcile(uploadJob._id);  
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error processing file" });
  }
};
