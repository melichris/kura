CREATE TABLE portfolios (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  slug              TEXT NOT NULL UNIQUE,
  display_name      TEXT,
  tagline           TEXT,
  location          TEXT,
  bio_short         TEXT,
  bio_long          TEXT,
  email             TEXT,
  github_url        TEXT,
  linkedin_url      TEXT,
  website_url       TEXT,
  company_name      TEXT,
  company_url       TEXT,
  own_company_name  TEXT,
  own_company_url   TEXT,
  avatar_url        TEXT,
  cv_url            TEXT,
  active_token_id   UUID,
  is_published      BOOLEAN NOT NULL DEFAULT FALSE,
  custom_domain     TEXT UNIQUE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER portfolios_updated_at
  BEFORE UPDATE ON portfolios
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE INDEX idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX idx_portfolios_slug ON portfolios(slug);
