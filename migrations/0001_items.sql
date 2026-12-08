-- Community content and messages. Bundled catalog data lives in the code, not here.
CREATE TABLE IF NOT EXISTS items (
  id         TEXT PRIMARY KEY,
  kind       TEXT NOT NULL CHECK (kind IN ('note', 'pyq', 'contact')),
  status     TEXT NOT NULL,
  json       TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_items_kind_status ON items (kind, status, created_at);
