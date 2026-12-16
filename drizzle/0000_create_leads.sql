CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL,
  language TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  service TEXT,
  message TEXT,
  consent INTEGER NOT NULL DEFAULT 1,
  source_url TEXT,
  user_agent TEXT,
  ip_hash TEXT,
  notification_status TEXT NOT NULL DEFAULT 'not_configured',
  notification_error TEXT,
  notified_at TEXT
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS lead_rate_limits (
  fingerprint TEXT NOT NULL,
  bucket TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (fingerprint, bucket)
);

