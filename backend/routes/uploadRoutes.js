
const express = require("express");
const multer = require("multer");
const uploadController = require("../controllers/UploadController");
const UploadJob = require("../models/UploadJob");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

// upload file
router.post("/upload", upload.single("file"), uploadController.uploadFile);



module.exports = router;
