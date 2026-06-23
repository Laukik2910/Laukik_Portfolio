/* Run with: node scripts/create-admin.js you@example.com yourpassword */
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env.local") });
const { DatabaseSync } = require("node:sqlite");
const bcrypt = require("bcryptjs");
const fs = require("fs");

const [, , email, password] = process.argv;

if (!email || !password) {
  console.error("Usage: node scripts/create-admin.js <email> <password>");
  process.exit(1);
}

const dataDir = path.join(__dirname, "..", "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, "portfolio.db");

const db = new DatabaseSync(dbPath);
db.exec(`
  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

(async () => {
  const hash = await bcrypt.hash(password, 12);
  const existing = db.prepare("SELECT id FROM admin_users WHERE email = ?").get(email);
  if (existing) {
    db.prepare("UPDATE admin_users SET password_hash = ? WHERE email = ?").run(hash, email);
    console.log(`Updated password for ${email}`);
  } else {
    db.prepare("INSERT INTO admin_users (email, password_hash) VALUES (?, ?)").run(email, hash);
    console.log(`Created admin account for ${email}`);
  }
  db.close();
})();
