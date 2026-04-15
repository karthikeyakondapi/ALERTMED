// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory DB (reset when server restarts)
let medicines = [
  { id: 1, name: "Metformin 500 mg", time: "08:00 AM", status: "pending" },
  { id: 2, name: "Amlodipine 10 mg", time: "09:00 PM", status: "pending" }
];

let alerts = []; // { type, time, read }
let meals = [];  // { id, sugarLevel, time }

// GET medicines
app.get("/api/medicines", (req, res) => {
  res.json(medicines);
});

// UPDATE medicine status
app.post("/api/medicines/:id/status", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { status } = req.body;
  const med = medicines.find(m => m.id === id);
  if (!med) return res.status(404).json({ error: "Medicine not found" });
  med.status = status;
  res.json(med);
});

// SOS alert
app.post("/api/sos", (req, res) => {
  const alert = {
    type: "SOS",
    time: new Date().toLocaleString(),
    read: false
  };
  alerts.unshift(alert);
  res.json({ message: "SOS recorded", alert });
});

// GET alerts
app.get("/api/alerts", (req, res) => {
  res.json(alerts);
});

// Mark alert as read (by index)
app.post("/api/alerts/:index/read", (req, res) => {
  const idx = parseInt(req.params.index, 10);
  if (idx < 0 || idx >= alerts.length) {
    return res.status(400).json({ error: "Invalid index" });
  }
  alerts[idx].read = true;
  alerts.splice(idx, 1);
  res.json({ message: "Alert marked as read" });
});

// Save meal (just sugar level for stats)
app.post("/api/meals", (req, res) => {
  const { sugarLevel } = req.body;
  if (!sugarLevel) return res.status(400).json({ error: "Missing sugarLevel" });
  const meal = {
    id: meals.length + 1,
    sugarLevel,
    time: new Date().toLocaleString()
  };
  meals.unshift(meal);
  res.json(meal);
});

// Basic stats for analytics
app.get("/api/stats", (req, res) => {
  const taken = medicines.filter(m => m.status === "taken").length;
  const total = medicines.length || 1;
  const adherencePercent = Math.round((taken / total) * 100);

  const highSugarMeals = meals.filter(m => m.sugarLevel === "high").length;

  const adherence = Array(7).fill(adherencePercent);
  const sugar = Array(7).fill(0);
  sugar[2] = highSugarMeals;

  res.json({ adherence, sugar });
});

// Serve frontend (root path only)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
