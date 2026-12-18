import { z } from "zod";

const TokenValue = z.object({
  value: z.string().min(1, "Token value cannot be empty"),
  description: z.string().optional(),
});

const TokenGroup = z.record(z.string(), TokenValue);

const TokenGroups = {
  colors: TokenGroup.optional(),
  gradients: TokenGroup.optional(),
  typography: TokenGroup.optional(),
  spacing: TokenGroup.optional(),
  borders: TokenGroup.optional(),
  shadows: TokenGroup.optional(),
};

export const TokenFileSchema = z
  .object({
    $name: z.string().min(1).max(80),
    $description: z.string().max(300).optional(),
    $version: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/, "Version must be semver: 1.0.0")
      .optional(),
    ...TokenGroups,
    light: z.object(TokenGroups).optional(),
  })
  .refine(
    (data) =>
      [
        data.colors,
        data.gradients,
        data.typography,
        data.spacing,
        data.borders,
        data.shadows,
      ].some((group) => group !== undefined),
    { message: "Token file must contain at least one token group" },
  );

export type TokenFile = z.infer<typeof TokenFileSchema>;
export type TokenGroupName = keyof typeof TokenGroups;
export type TokenValue = z.infer<typeof TokenValue>;
