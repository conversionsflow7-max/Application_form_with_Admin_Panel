const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
// Parses incoming JSON payloads
app.use(express.json()); 

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("✅ MongoDB Connected");
})
.catch((err) => {
  console.log("❌ MongoDB Error");
  console.log(err);
});

mongoose.connection.on("connected", () => {
  console.log("🔥 Mongoose connected");
});

mongoose.connection.on("error", (err) => {
  console.log("❌ Mongoose connection error:", err);
});

// Schema
const applicationSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String
});

// Model
const Application = mongoose.model(
  "Application",
  applicationSchema
);

// Home route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// CREATE: Submit application route
app.post("/submit-application", async (req, res) => {
  try {
    const newApplication = new Application(req.body);
    await newApplication.save();

    res.json({
      message: "Application submitted successfully!"
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error saving application"
    });
  }
});

// READ: Get all applications
app.get("/applications", async (req, res) => {
  try {
    const applications = await Application.find();
    res.json(applications);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error fetching applications"
    });
  }
});

// UPDATE: Edit application
app.put("/applications/:id", async (req, res) => {
  try {
    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } 
    );

    if (!updatedApplication) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({
      message: "Application updated successfully!",
      data: updatedApplication
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error updating application"
    });
  }
});

// DELETE: Remove application
app.delete("/applications/:id", async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({
      message: "Application deleted successfully"
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error deleting application"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});