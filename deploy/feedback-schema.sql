CREATE TABLE IF NOT EXISTS feedback_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  salt TEXT NOT NULL
);
INSERT OR IGNORE INTO feedback_settings VALUES (1, lower(hex(randomblob(32))));
CREATE TABLE IF NOT EXISTS guide_feedback (
  id TEXT PRIMARY KEY,
  tour TEXT NOT NULL,
  day TEXT NOT NULL,
  bucket TEXT NOT NULL,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  clarity INTEGER CHECK (clarity BETWEEN 1 AND 5),
  learning INTEGER CHECK (learning BETWEEN 1 AND 5),
  navigation INTEGER CHECK (navigation BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  is_public INTEGER NOT NULL DEFAULT 1 CHECK (is_public IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS guide_feedback_recent ON guide_feedback(tour, is_public, created_at DESC);
CREATE INDEX IF NOT EXISTS guide_feedback_limit ON guide_feedback(tour, day, bucket);
