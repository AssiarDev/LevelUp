DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'levelup_api') THEN
    CREATE ROLE levelup_api NOLOGIN;
  END IF;
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'levelup_collector') THEN
    CREATE ROLE levelup_collector NOLOGIN;
  END IF;
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'levelup_composer') THEN
    CREATE ROLE levelup_composer NOLOGIN;
  END IF;
END
$$;

REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO levelup_api, levelup_collector, levelup_composer;

GRANT SELECT, INSERT, UPDATE, DELETE ON users, rotations TO levelup_api;
GRANT SELECT ON themes, contents TO levelup_api;
GRANT SELECT, UPDATE (active) ON sources TO levelup_api;
GRANT SELECT, INSERT, UPDATE (validated_at) ON digests TO levelup_api;
GRANT SELECT, INSERT ON digest_contents TO levelup_api;
GRANT USAGE ON SEQUENCE users_id_seq, digests_id_seq TO levelup_api;

GRANT SELECT ON sources TO levelup_collector;
GRANT SELECT, INSERT ON contents TO levelup_collector;
GRANT USAGE ON SEQUENCE contents_id_seq TO levelup_collector;

GRANT SELECT (id, watch_duration_minutes, onboarding_completed) ON users TO levelup_composer;
GRANT SELECT ON rotations, themes, sources, contents TO levelup_composer;
GRANT SELECT, INSERT ON digests, digest_contents TO levelup_composer;
GRANT USAGE ON SEQUENCE digests_id_seq TO levelup_composer;