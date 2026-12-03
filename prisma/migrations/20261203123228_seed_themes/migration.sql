INSERT INTO themes (label, default_position) VALUES
  ('Architecture', 1),
  ('Conception', 2),
  ('Backend', 3),
  ('Frontend', 4),
  ('Sécurité', 5),
  ('Qualité, tests, DevOps', 6),
  ('IA et transverse', 7)
ON CONFLICT (label) DO NOTHING;