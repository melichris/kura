CREATE TABLE media (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id  UUID NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  media_type    TEXT NOT NULL CHECK (media_type IN ('avatar', 'cv', 'asset')),
  file_name     TEXT NOT NULL,
  storage_path  TEXT NOT NULL,
  public_url    TEXT NOT NULL,
  size_bytes    INT,
  mime_type     TEXT,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_media_portfolio_id ON media(portfolio_id);
CREATE INDEX idx_media_type ON media(portfolio_id, media_type);
