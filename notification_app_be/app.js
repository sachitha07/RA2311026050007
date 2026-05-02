const express = require("express");
const axios = require("axios");
const Log = require("../logging_middleware/logger");

const app = express();
app.use(express.json());

// 🔹 Middleware logging (runs for every request)
app.use(async (req, res, next) => {
  await Log("backend", "info", "middleware", `Request ${req.method} ${req.url}`);
  next();
});

// 🔹 Test route
app.get("/", async (req, res) => {
  await Log("backend", "info", "route", "Home route hit");
  res.send("Working");
});

// 🔹 Notifications route
app.get("/notifications", async (req, res) => {
  try {
    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications"
    );

    const notifications = response.data.notifications;

    // sort by latest timestamp
    notifications.sort((a, b) => {
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    await Log("backend", "info", "service", "Fetched notifications");

    res.status(200).json(notifications.slice(0, 10));

  } catch (err) {
    await Log("backend", "error", "handler", "Failed to fetch notifications");
    res.status(500).send("Error fetching notifications");
  }
});

// 🔹 Start server (KEEP THIS AT END)
app.listen(3000, () => {
  console.log("Server running on port 3000");
});