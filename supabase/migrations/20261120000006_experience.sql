CREATE TABLE experience (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id  UUID NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  entry_type    TEXT NOT NULL CHECK (entry_type IN ('work', 'education')),
  title         TEXT NOT NULL,
  organization  TEXT NOT NULL,
  location      TEXT,
  year_start    TEXT NOT NULL,
  year_end      TEXT,
  is_current    BOOLEAN NOT NULL DEFAULT FALSE,
  description   TEXT,
  order_index   SMALLINT NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER experience_updated_at
  BEFORE UPDATE ON experience
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE INDEX idx_experience_portfolio_id ON experience(portfolio_id);
CREATE INDEX idx_experience_type ON experience(portfolio_id, entry_type);
