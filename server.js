// server.js

// require("dotenv").config();
require("./config/loadEnv");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// ----------------------------
// Middleware
// ----------------------------
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Serve local uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ----------------------------
// Database Connection
// ----------------------------
mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err.message));

// ----------------------------
// Routes
// ----------------------------

app.use("/api/auth", require("./routes/auth.routes"));

app.use("/api/property/residential", require("./routes/residentialProperty.routes"));
app.use("/api/property/commercial", require("./routes/commercialProperty.routes"));

app.use("/api/customer/residential", require("./routes/residentialCustomer.routes"));
app.use("/api/customer/commercial", require("./routes/commercialCustomer.routes"));

app.use("/api/match", require("./routes/match.routes")); // optional smaller file
app.use("/api/global", require("./routes/globalSearch.routes"));

app.use("/api/meeting", require("./routes/meeting.routes"));
app.use("/api/reminder", require("./routes/reminder.routes"));

app.use("/api/upload", require("./routes/upload.routes"));

// ----------------------------
// Health check
// ----------------------------
app.get("/", (req, res) => {
  res.json({ success: true, message: "Realto API running" });
});

// ----------------------------
// Error handler
// ----------------------------
app.use((err, req, res, next) => {
  console.error("❌ Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message
  });
});

// ----------------------------
// Start Server
// ----------------------------
const PORT = process.env.PORT || 7002;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
