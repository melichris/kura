import type { Database } from "./database.types";

export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Experience = Database["public"]["Tables"]["experience"]["Row"];
export type Media = Database["public"]["Tables"]["media"]["Row"];
