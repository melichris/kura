import type { Database } from "./database.types";
import { z } from "zod";

export type Section = Database["public"]["Tables"]["sections"]["Row"];
export type SectionInsert = Database["public"]["Tables"]["sections"]["Insert"];
export type SectionUpdate = Database["public"]["Tables"]["sections"]["Update"];

export const HeroContentSchema = z.object({
  label: z
    .string()
    .max(120)
    .default("LEAD SOFTWARE ENGINEER, DOUALA, CAMEROON"),
  headline_1: z.string().max(60).default("Building software"),
  headline_2_italic: z.string().max(60).default("that moves"),
  headline_2_suffix: z.string().max(60).default("things"),
  headline_3: z.string().max(60).default("forward."),
  subtext: z.string().max(300).default(""),
  cta_primary_label: z.string().max(40).default("Explore my work"),
  cta_primary_url: z.string().default("#work"),
  cta_secondary_label: z.string().max(40).default("Get in touch"),
  cta_secondary_url: z.string().default("#contact"),
  photo_overlay: z.string().max(20).default("MC / 001"),
  bottom_tags: z
    .array(z.string().max(40))
    .length(3)
    .default(["ENGINEER FOR SCALE", "DESIGN FOR PEOPLE", "SHIP WITH CARE"]),
});

export type HeroContent = z.infer<typeof HeroContentSchema>;

export const AboutContentSchema = z.object({
  section_label: z.string().max(60).default("01 / A LITTLE ABOUT ME"),
  headline: z.string().max(60).default("More than code."),
  headline_italic: z.string().max(60).default("A builder's mindset."),
  body_1: z.string().max(400).default(""),
  body_2: z.string().max(400).default(""),
  github_link_label: z.string().max(40).default("Explore my GitHub"),
  github_link_url: z.string().default(""),
});

export type AboutContent = z.infer<typeof AboutContentSchema>;

export const WorkContentSchema = z.object({
  section_label: z.string().max(60).default("02 / SELECTED WORK"),
  headline_1: z.string().max(80).default("Products, platforms,"),
  headline_2: z.string().max(80).default("and real-world impact."),
  body: z
    .string()
    .max(300)
    .default(
      "A selection of work across entrepreneurship, engineering leadership, fintech, telecommunications, commerce, and education. Some client work remains private.",
    ),
  show_archive: z.boolean().default(true),
});

export type WorkContent = z.infer<typeof WorkContentSchema>;
