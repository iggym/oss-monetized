-- Apply with: wrangler d1 execute substrate --file=schema.sql --remote
CREATE TABLE IF NOT EXISTS relay_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  relay_id TEXT NOT NULL,
  method TEXT NOT NULL,
  headers TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS relay_events_lookup ON relay_events(relay_id, created_at DESC);
CREATE TABLE IF NOT EXISTS directory_repos (
  repo TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
  license TEXT NOT NULL, description TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS sponsor_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
  project TEXT NOT NULL, message TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
