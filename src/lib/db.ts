import path from 'path'

type SqliteDatabase = import('better-sqlite3').Database

let db: SqliteDatabase | null = null

export async function getDb(): Promise<SqliteDatabase> {
  if (db) return db
  const { default: Database } = await import('better-sqlite3')
  const dbPath = path.join(process.cwd(), 'data', 'waitlist.db')
  const { mkdirSync } = await import('fs')
  try {
    mkdirSync(path.join(process.cwd(), 'data'), { recursive: true })
  } catch {}
  db = new Database(dbPath)
  db.exec(`
    CREATE TABLE IF NOT EXISTS waitlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      user_type TEXT DEFAULT 'unknown',
      source TEXT DEFAULT 'website',
      ip TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_email ON waitlist(email);
    CREATE INDEX IF NOT EXISTS idx_created ON waitlist(created_at);
  `)
  return db
}
