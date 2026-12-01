import type { Database } from "./database.types";

export type User = Database["public"]["Tables"]["users"]["Row"];
export type Portfolio = Database["public"]["Tables"]["portfolios"]["Row"];
