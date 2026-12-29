import { notFound } from "next/navigation";

import { AboutSection } from "../../components/portfolio/AboutSection";
import { HeroSection } from "../../components/portfolio/HeroSection";
import { WorkSection } from "../../components/portfolio/WorkSection";
import { getPortfolioBySlug } from "../../lib/portfolio/getData";
import {
  AboutContentSchema,
  HeroContentSchema,
  WorkContentSchema,
} from "../../lib/types/sections";

export default async function PortfolioPage() {
  const slug = process.env.DEFAULT_PORTFOLIO_SLUG ?? "melichris";
  const { portfolio, sections, projects } = await getPortfolioBySlug(slug);

  if (!portfolio) {
    notFound();
  }

  const heroSection = sections.find((section) => section.type === "hero");
  const heroContent = HeroContentSchema.parse(heroSection?.content ?? {});
  const aboutSection = sections.find((section) => section.type === "about");
  const aboutContent = AboutContentSchema.parse(aboutSection?.content ?? {});
  const workSection = sections.find((section) => section.type === "work");
  const workContent = WorkContentSchema.parse(workSection?.content ?? {});

  return (
    <main>
      <HeroSection content={heroContent} portfolio={portfolio} />
      <AboutSection content={aboutContent} />
      <WorkSection content={workContent} projects={projects} />
    </main>
  );
}
