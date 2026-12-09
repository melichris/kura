CREATE TABLE plans (
  id                    TEXT PRIMARY KEY,
  name                  TEXT NOT NULL,
  max_projects          INT NOT NULL DEFAULT 3,
  max_sections          INT NOT NULL DEFAULT 6,
  custom_domain         BOOLEAN NOT NULL DEFAULT FALSE,
  analytics             BOOLEAN NOT NULL DEFAULT FALSE,
  stripe_price_id       TEXT,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO plans (id, name, max_projects, max_sections, custom_domain, analytics, stripe_price_id)
VALUES
  ('free', 'Free',  3,  6,  FALSE, FALSE, NULL),
  ('pro',  'Pro',   -1, -1, TRUE,  TRUE,  'price_XXXXXXXXXXXXXXXX');
