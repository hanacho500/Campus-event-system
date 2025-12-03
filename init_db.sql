-- init_db.sql
-- (Optional) SQL statements to inspect DB and tables.
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  category TEXT,
  description TEXT,
  date TEXT,
  venue TEXT
);

CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  event_id INTEGER,
  registered_at TEXT DEFAULT (datetime('now'))
);
