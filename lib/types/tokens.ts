import type { Database } from "./database.types";

export type DesignToken = Database["public"]["Tables"]["design_tokens"]["Row"];
export type DesignTokenInsert = Database["public"]["Tables"]["design_tokens"]["Insert"];
