const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let guests = [];
let scans = [];

// Save attendees (from frontend)
app.post('/guests', (req, res) => {
  guests = req.body;
  res.send({ message: "Guests saved" });
});

// Get attendees
app.get('/guests', (req, res) => {
  res.send(guests);
});

// Scan API
app.post('/scan', (req, res) => {
  const { uid } = req.body;

  const guest = guests.find(g => g.uid === uid);

  if (!guest) {
    return res.send({ status: "not_found" });
  }

  if (guest.checkinCount >= 1) {
    return res.send({ status: "duplicate", guest });
  }

  guest.checkinCount = (guest.checkinCount || 0) + 1;
  guest.lastCheckin = new Date().toISOString();

    scans.push({
    uid,
    time: new Date().toISOString()
  });

  res.send({ status: "success", guest });
});

// Get scans
app.get('/scans', (req, res) => {
  res.send(scans);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
