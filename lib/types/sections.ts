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
