// Simple Node.js + Express backend with SQLite (sqlite3)
// Provides:
// - GET /api/events
// - POST /api/register
// - Serves static files from 'public'

const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const DB_FILE = path.join(__dirname, 'events.db');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize DB (create if not exists)
function initDb() {
  const dbExists = fs.existsSync(DB_FILE);
  const db = new sqlite3.Database(DB_FILE);
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      category TEXT,
      description TEXT,
      date TEXT,
      venue TEXT
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      event_id INTEGER,
      registered_at TEXT DEFAULT (datetime('now'))
    )`);
    if (!dbExists) {
      const stmt = db.prepare("INSERT INTO events (title,category,description,date,venue) VALUES (?,?,?,?,?)");
      stmt.run("Tech Workshop: Introduction to Python", "Workshop", "Learn Python basics with hands-on practice.", "2025-03-10", "ICT Hall B");
      stmt.run("Academic Seminar: AI in Education", "Academic", "A seminar on how AI will transform teaching.", "2025-03-15", "Main Auditorium");
      stmt.run("Interfaculty Sports Competition", "Sports", "Students compete in football, athletics & more.", "2025-04-04", "Sports Complex");
      stmt.run("Cultural Night 2025", "Social", "Dance, drama, music, food and culture showcase.", "2025-04-20", "Student Union Hall");
      stmt.finalize();
      console.log("Seeded sample events.");
    }
  });
  db.close();
}

initDb();

// API: list events
app.get('/api/events', (req, res) => {
  const db = new sqlite3.Database(DB_FILE);
  db.all("SELECT * FROM events ORDER BY date", [], (err, rows) => {
    if (err) { res.status(500).send(err.message); return; }
    res.json(rows);
  });
  db.close();
});

// API: register
app.post('/api/register', (req, res) => {
  const { name, email, event_id } = req.body;
  if (!name || !email) return res.status(400).send("Missing name or email.");
  const db = new sqlite3.Database(DB_FILE);
  const stmt = db.prepare("INSERT INTO registrations (name,email,event_id) VALUES (?,?,?)");
  stmt.run(name, email, event_id || null, function(err) {
    if (err) { res.status(500).send(err.message); }
    else { res.status(201).json({ id: this.lastID }); }
  });
  stmt.finalize();
  db.close();
});

app.listen(PORT, () => {
  console.log(`Campus Event Hub running at http://localhost:${PORT}`);
});
