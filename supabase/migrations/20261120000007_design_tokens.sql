CREATE TABLE design_tokens (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id    UUID NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  raw_json        JSONB NOT NULL,
  generated_css   TEXT NOT NULL,
  storage_path    TEXT NOT NULL,
  is_active       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX idx_one_active_token
  ON design_tokens(portfolio_id)
  WHERE is_active = TRUE;

CREATE INDEX idx_tokens_portfolio_id ON design_tokens(portfolio_id);
