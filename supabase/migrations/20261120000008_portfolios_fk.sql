ALTER TABLE portfolios
  ADD CONSTRAINT fk_active_token
  FOREIGN KEY (active_token_id) REFERENCES design_tokens(id)
  ON DELETE SET NULL;
