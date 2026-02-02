
// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const uploadRoutes = require("./routes/UploadRoutes");


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api", uploadRoutes);


// Simple health check route
app.get("/health", (req, res) => {
  res.json({ status: "Server is running" });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));



// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
