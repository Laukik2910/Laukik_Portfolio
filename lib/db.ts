import { DatabaseSync } from "node:sqlite";
import path from "path";
import fs from "fs";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, "portfolio.db");

declare global {
  // eslint-disable-next-line no-var
  var __db: DatabaseSync | undefined;
}

function getDb(): DatabaseSync {
  if (!global.__db) {
    global.__db = new DatabaseSync(dbPath);
    global.__db.exec("PRAGMA journal_mode = WAL;");
    migrate(global.__db);
  }
  return global.__db;
}

function migrate(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT DEFAULT '',
      tagline TEXT DEFAULT '',
      bio TEXT DEFAULT '',
      location TEXT DEFAULT '',
      email TEXT DEFAULT '',
      phone TEXT DEFAULT '',
      linkedin_url TEXT DEFAULT '',
      github_url TEXT DEFAULT '',
      resume_url TEXT DEFAULT '',
      photo_url TEXT DEFAULT '',
      open_to_work INTEGER DEFAULT 1,
      stat1_value TEXT DEFAULT '',
      stat1_label TEXT DEFAULT '',
      stat2_value TEXT DEFAULT '',
      stat2_label TEXT DEFAULT '',
      stat3_value TEXT DEFAULT '',
      stat3_label TEXT DEFAULT '',
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      category TEXT DEFAULT '',
      cover_emoji TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      summary TEXT DEFAULT '',
      problem TEXT DEFAULT '',
      approach TEXT DEFAULT '',
      artifacts TEXT DEFAULT '',
      estimation TEXT DEFAULT '',
      outcome TEXT DEFAULT '',
      tech_tags TEXT DEFAULT '',
      external_url TEXT DEFAULT '',
      repo_url TEXT DEFAULT '',
      featured INTEGER DEFAULT 0,
      status TEXT DEFAULT 'draft',
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS certifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      issuer TEXT DEFAULT '',
      issue_date TEXT DEFAULT '',
      credential_url TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      description TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name_enc TEXT NOT NULL,
      email_enc TEXT NOT NULL,
      message_enc TEXT NOT NULL,
      read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const tryAddColumn = (table: string, columnDef: string) => {
    try {
      db.exec(`ALTER TABLE ${table} ADD COLUMN ${columnDef};`);
    } catch {
      // column already exists, ignore
    }
  };
  tryAddColumn("profile", "photo_url TEXT DEFAULT ''");
  tryAddColumn("projects", "image_url TEXT DEFAULT ''");
  tryAddColumn("certifications", "image_url TEXT DEFAULT ''");

  const row = db.prepare("SELECT id FROM profile WHERE id = 1").get();
  if (!row) {
    db.prepare(
      `INSERT INTO profile (id, name, tagline, bio, stat1_value, stat1_label, stat2_value, stat2_label, stat3_value, stat3_label)
       VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      "Laukik Saxena",
      "Aspiring Product Manager & Business Analyst",
      "Final-year B.Tech ECE student combining technical depth in ML/AI with formal product management training and real ops leadership experience.",
      "03", "Case studies",
      "05", "Certifications",
      "8.17", "CGPA"
    );
  }
}

export default getDb;
