DROP TABLE IF EXISTS entries;
--> statement-breakpoint
CREATE TABLE profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  sex TEXT NOT NULL,
  age INTEGER NOT NULL,
  weight_kg REAL NOT NULL,
  height_cm REAL NOT NULL,
  waist_cm REAL,
  neck_cm REAL,
  hip_cm REAL,
  goal TEXT NOT NULL,
  level TEXT NOT NULL,
  place TEXT NOT NULL,
  home_equipment TEXT,
  days_per_week INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE evaluations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  weight_kg REAL NOT NULL,
  bmi REAL NOT NULL,
  body_fat_pct REAL,
  bmr REAL NOT NULL,
  tdee REAL NOT NULL,
  target_calories INTEGER NOT NULL,
  protein_g INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE workout_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  day_label TEXT NOT NULL,
  focus TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
