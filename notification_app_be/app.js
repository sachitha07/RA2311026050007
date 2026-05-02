const express = require("express");
const axios = require("axios");
const Log = require("../logging_middleware/logger");

const app = express();
app.use(express.json());

// middleware logging
app.use(async (req, res, next) => {
  await Log("backend", "info", "middleware", `Request ${req.method} ${req.url}`);
  next();
});

// test route
app.get("/", async (req, res) => {
  await Log("backend", "info", "route", "Home route");
  res.send("Working");
});

app.listen(3000, () => {
  console.log("Server running");
});

app.get("/notifications", async (req, res) => {
  try {
    const response = await axios.get("http://20.207.122.201/evaluation-service/notifications");

    const notifications = response.data.notifications;

    // simple sorting (latest first)
    notifications.sort((a, b) => new Date(b.Timestamp) - new Date(a.Timestamp));

    await Log("backend", "info", "service", "Fetched notifications");

    res.json(notifications.slice(0, 10)); // top 10

  } catch (err) {
    await Log("backend", "error", "handler", "Failed to fetch notifications");
    res.status(500).send("Error");
  }
});