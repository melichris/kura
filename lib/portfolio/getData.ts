import { createClient } from "../supabase/server";
import type { Project } from "../types/portfolio";
import type { Section } from "../types/sections";
import type { Portfolio } from "../types/user";

type TokenCSSRow = {
  generated_css: string;
};

export async function getPortfolioBySlug(
  slug: string,
): Promise<{
  portfolio: Portfolio | null;
  tokenCSS: string | null;
  sections: Section[];
  projects: Project[];
}> {
  const supabase = await createClient();

  const { data: portfolioData, error: portfolioError } = await supabase
    .from("portfolios")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (portfolioError || !portfolioData) {
    return { portfolio: null, tokenCSS: null, sections: [], projects: [] };
  }

  const portfolio = portfolioData as Portfolio;
  const [{ data: sectionData }, { data: projectData, error: projectError }] =
    await Promise.all([
      supabase
        .from("sections")
        .select("*")
        .eq("portfolio_id", portfolio.id)
        .eq("is_visible", true)
        .order("order_index", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .eq("portfolio_id", portfolio.id)
        .is("archived_at", null)
        .order("order_index", { ascending: true }),
    ]);

  if (projectError) {
    throw new Error(`Failed to load portfolio projects: ${projectError.message}`);
  }

  const sections = sectionData ?? [];
  const projects = projectData ?? [];

  if (!portfolio.active_token_id) {
    return { portfolio, tokenCSS: null, sections, projects };
  }

  const { data: tokenData, error: tokenError } = await supabase
    .from("design_tokens")
    .select("generated_css")
    .eq("id", portfolio.active_token_id)
    .eq("portfolio_id", portfolio.id)
    .eq("is_active", true)
    .maybeSingle();

  if (tokenError || !tokenData) {
    return { portfolio, tokenCSS: null, sections, projects };
  }

  const token = tokenData as TokenCSSRow;
  return { portfolio, tokenCSS: token.generated_css, sections, projects };
}
