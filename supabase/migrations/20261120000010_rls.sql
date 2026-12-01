ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own row" ON users FOR SELECT USING (id = auth.uid());
CREATE POLICY "Users can update own row" ON users FOR UPDATE USING (id = auth.uid());

ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read published portfolios" ON portfolios FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Owner can read own portfolio" ON portfolios FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Owner can insert portfolio" ON portfolios FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Owner can update own portfolio" ON portfolios FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "Owner can delete own portfolio" ON portfolios FOR DELETE USING (user_id = auth.uid());

ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read visible sections" ON sections FOR SELECT USING (is_visible = TRUE AND EXISTS (SELECT 1 FROM portfolios p WHERE p.id = sections.portfolio_id AND p.is_published = TRUE));
CREATE POLICY "Owner can read own sections" ON sections FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Owner can insert sections" ON sections FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Owner can update own sections" ON sections FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "Owner can delete own sections" ON sections FOR DELETE USING (user_id = auth.uid());

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read active featured projects" ON projects FOR SELECT USING (archived_at IS NULL AND EXISTS (SELECT 1 FROM portfolios p WHERE p.id = projects.portfolio_id AND p.is_published = TRUE));
CREATE POLICY "Owner can read own projects" ON projects FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Owner can insert projects" ON projects FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Owner can update own projects" ON projects FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "Owner can delete own projects" ON projects FOR DELETE USING (user_id = auth.uid());

ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read experience" ON experience FOR SELECT USING (EXISTS (SELECT 1 FROM portfolios p WHERE p.id = experience.portfolio_id AND p.is_published = TRUE));
CREATE POLICY "Owner can manage own experience" ON experience FOR ALL USING (user_id = auth.uid());

ALTER TABLE design_tokens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read active token" ON design_tokens FOR SELECT USING (is_active = TRUE AND EXISTS (SELECT 1 FROM portfolios p WHERE p.id = design_tokens.portfolio_id AND p.is_published = TRUE));
CREATE POLICY "Owner can manage own tokens" ON design_tokens FOR ALL USING (user_id = auth.uid());

ALTER TABLE media ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read active media" ON media FOR SELECT USING (is_active = TRUE AND EXISTS (SELECT 1 FROM portfolios p WHERE p.id = media.portfolio_id AND p.is_published = TRUE));
CREATE POLICY "Owner can manage own media" ON media FOR ALL USING (user_id = auth.uid());
