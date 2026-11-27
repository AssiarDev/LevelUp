ALTER TABLE rotations ADD CONSTRAINT rotations_position_check CHECK (position BETWEEN 1 AND 7);
ALTER TABLE themes ADD CONSTRAINT themes_default_position_check CHECK (default_position BETWEEN 1 AND 7);
ALTER TABLE digest_contents ADD CONSTRAINT digest_contents_position_check CHECK (position >= 1);
ALTER TABLE users ADD CONSTRAINT users_watch_duration_minutes_check CHECK (watch_duration_minutes > 0);
ALTER TABLE users ADD CONSTRAINT users_email_lowercase_check CHECK (email = lower(email));