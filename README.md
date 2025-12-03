# Campus Event Hub
A complete small web project (frontend + simple Node.js backend with SQLite) created from your project document.

## What's included
- `public/` - frontend (index.html, styles.css, script.js)
- `server.js` - Node.js + Express backend (serves frontend, provides API)
- `package.json` - npm metadata
- `events.db` (created on first run) - SQLite DB file
- `README.md` - this file

## Requirements
- Node.js (v14+ recommended)
- npm (comes with Node.js)

## Quick start (run locally)
1. Extract the zip and open a terminal in the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open your browser at: `http://localhost:3000`

## What the server does
- Serves static frontend files from `/public`
- `GET /api/events` - returns events stored in the SQLite DB
- `POST /api/register` - accepts `{name, email, event_id}` and stores registration

## Notes & next steps
- To add events manually, either:
  - Modify `server.js` seed data (on first run it seeds sample events), or
  - Use a SQLite browser to edit `events.db` after first run.
- To deploy to a real server, consider Heroku, Render, or a VPS. Build a production process and secure the service (HTTPS, validation, rate-limits, email confirmations).
- If you'd rather use Python (Flask) backend or add authentication (university SSO), tell me and I will generate that variant.

## Troubleshooting
- If port 3000 is in use, set environment variable:
  ```bash
  PORT=4000 npm start
  ```
- If you don't have Node.js installed, download it from https://nodejs.org

Enjoy! 🎉
