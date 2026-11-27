CREATE TABLE accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL,
  token TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE memberships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL UNIQUE,
  payment_status TEXT NOT NULL DEFAULT '',
  payment_method TEXT NOT NULL DEFAULT '',
  payment_reference TEXT NOT NULL DEFAULT '',
  payer_name TEXT NOT NULL DEFAULT '',
  payment_detail TEXT NOT NULL DEFAULT '',
  payment_reported_at INTEGER,
  active_until INTEGER,
  code_hash TEXT NOT NULL DEFAULT '',
  code_email TEXT NOT NULL DEFAULT '',
  code_expires_at INTEGER,
  code_attempts INTEGER NOT NULL DEFAULT 0,
  code_sent_at INTEGER,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN account_id INTEGER;
--> statement-breakpoint
ALTER TABLE evaluations ADD COLUMN account_id INTEGER;
--> statement-breakpoint
ALTER TABLE workout_logs ADD COLUMN account_id INTEGER;
