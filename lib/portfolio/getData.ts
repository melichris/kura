import { createClient } from "../supabase/server";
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
}> {
  const supabase = await createClient();

  const { data: portfolioData, error: portfolioError } = await supabase
    .from("portfolios")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (portfolioError || !portfolioData) {
    return { portfolio: null, tokenCSS: null, sections: [] };
  }

  const portfolio = portfolioData as Portfolio;
  const { data: sectionData } = await supabase
    .from("sections")
    .select("*")
    .eq("portfolio_id", portfolio.id)
    .eq("is_visible", true)
    .order("order_index", { ascending: true });

  const sections = sectionData ?? [];

  if (!portfolio.active_token_id) {
    return { portfolio, tokenCSS: null, sections };
  }

  const { data: tokenData, error: tokenError } = await supabase
    .from("design_tokens")
    .select("generated_css")
    .eq("id", portfolio.active_token_id)
    .eq("portfolio_id", portfolio.id)
    .eq("is_active", true)
    .maybeSingle();

  if (tokenError || !tokenData) {
    return { portfolio, tokenCSS: null, sections };
  }

  const token = tokenData as TokenCSSRow;
  return { portfolio, tokenCSS: token.generated_css, sections };
}
