CREATE TABLE projects (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id    UUID NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  abbreviation    TEXT NOT NULL,
  company         TEXT NOT NULL,
  category        TEXT NOT NULL,
  title           TEXT NOT NULL,
  role            TEXT NOT NULL,
  description     TEXT NOT NULL,
  tags            TEXT[] NOT NULL DEFAULT '{}',
  card_gradient   TEXT NOT NULL DEFAULT 'green',
  links           JSONB NOT NULL DEFAULT '[]',
  is_featured     BOOLEAN NOT NULL DEFAULT TRUE,
  order_index     SMALLINT NOT NULL DEFAULT 0,
  archived_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE INDEX idx_projects_portfolio_id ON projects(portfolio_id);
CREATE INDEX idx_projects_featured ON projects(portfolio_id, is_featured)
  WHERE archived_at IS NULL;
