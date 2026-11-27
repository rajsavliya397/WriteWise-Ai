import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "900mb" }));
app.use(express.urlencoded({ limit: "900mb", extended: true }));

// Home route
app.get("/", (req, res) => {
  res.status(200).send("WriteWise AI Server is Running 🚀");
});

// API routes
app.use("/api/ai", aiRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({
    success: true,
    server: "running",
    database: mongoose.connection.readyState === 1
      ? "connected"
      : "disconnected"
  });
});

// Port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log("-----------------------------------");
  console.log("WriteWise AI Backend Started 🚀");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api/ai`);
  console.log("-----------------------------------");
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully ✅");
  })
  .catch((error) => {
    console.error("MongoDB Connection Error ❌");
    console.error(error.message);
  });