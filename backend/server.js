const path = require("path");
require("dotenv").config({
  path: path.join(__dirname, "../.env")
});

const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "APTrack Workflow Manager",
    team: "EMANY",
    database: "aptrack_warmup"
  });
});

// API routes will be added here step by step
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/lists", require("./routes/listRoutes"));
// app.use("/api/items", require("./routes/itemRoutes"));

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// API 404 handler
app.use("/api", (req, res) => {
  res.status(404).json({
    message: "API route not found"
  });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Local URL: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:");
    console.error(error);
    process.exit(1);
  }
};

startServer();