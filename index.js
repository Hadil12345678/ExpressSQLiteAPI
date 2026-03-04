const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const db = require('./database');

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// --------------------
// 1️⃣ CORS Configuration
// --------------------
// Allow all origins (any frontend can access your API)
app.use(cors());

// To restrict to certain domains, you can uncomment:
// app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:4200'] }));

// --------------------
// 2️⃣ Rate Limiting
// --------------------
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,                 // Max 100 requests per IP per window
  message: 'Too many requests made from this IP, please try again after 15 minutes.'
});
app.use(limiter);

// --------------------
// 3️⃣ Your existing routes
// --------------------
app.get('/', (req, res) => res.json("Person Registry, choose the right routing!"));

app.get('/users', (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success", data: rows });
  });
});

app.get('/users/:id', (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM users WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success", data: row });
  });
});

app.post('/users', (req, res) => {
  const { name, address } = req.body;
  db.run(`INSERT INTO users (name, address) VALUES (?, ?)`, [name, address], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success", data: { id: this.lastID } });
  });
});

app.put('/users/:id', (req, res) => {
  const { name, address } = req.body;
  const id = req.params.id;
  db.run(`UPDATE users SET name = ?, address = ? WHERE id = ?`, [name, address, id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success" });
  });
});

app.delete('/users/:id', (req, res) => {
  const id = req.params.id;
  db.run(`DELETE FROM users WHERE id = ?`, [id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success" });
  });
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));