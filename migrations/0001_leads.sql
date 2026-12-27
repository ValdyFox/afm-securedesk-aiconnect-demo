CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  contact TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  business_type TEXT NOT NULL,
  staff_count TEXT,
  message TEXT,
  consent INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'website'
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at);
