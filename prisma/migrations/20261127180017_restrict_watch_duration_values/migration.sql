ALTER TABLE users DROP CONSTRAINT users_watch_duration_minutes_check;
ALTER TABLE users ADD CONSTRAINT users_watch_duration_minutes_check CHECK (watch_duration_minutes IN (10, 15, 20, 30));