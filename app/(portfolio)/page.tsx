import { notFound } from "next/navigation";

import { HeroSection } from "../../components/portfolio/HeroSection";
import { getPortfolioBySlug } from "../../lib/portfolio/getData";
import { HeroContentSchema } from "../../lib/types/sections";

export default async function PortfolioPage() {
  const slug = process.env.DEFAULT_PORTFOLIO_SLUG ?? "melichris";
  const { portfolio, sections } = await getPortfolioBySlug(slug);

  if (!portfolio) {
    notFound();
  }

  const heroSection = sections.find((section) => section.type === "hero");
  const heroContent = HeroContentSchema.parse(heroSection?.content ?? {});

  return (
    <main>
      <HeroSection content={heroContent} portfolio={portfolio} />
    </main>
  );
}
