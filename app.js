const express = require("express");
const path = require("path");

const logger = require("./middleware/logger");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/students", studentRoutes);

// Home Route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Server
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});