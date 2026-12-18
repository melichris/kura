import type { TokenFile, TokenGroupName } from "./validator";

export type TokenMap = Map<string, string>;

const GROUP_PREFIX: Record<TokenGroupName, string> = {
  colors: "--color",
  gradients: "--gradient",
  typography: "--font",
  spacing: "--spacing",
  borders: "--border",
  shadows: "--shadow",
};

const TOKEN_GROUPS: readonly TokenGroupName[] = [
  "colors",
  "gradients",
  "typography",
  "spacing",
  "borders",
  "shadows",
];

function getCSSVariableName(group: TokenGroupName, key: string): string {
  if (group === "typography" && (key.startsWith("font-") || key.startsWith("letter-spacing-"))) {
    return `--${key}`;
  }

  return `${GROUP_PREFIX[group]}-${key}`;
}

function parseGroups(file: Pick<TokenFile, TokenGroupName>): TokenMap {
  const map: TokenMap = new Map();

  for (const group of TOKEN_GROUPS) {
    const tokens = file[group];
    if (!tokens) continue;

    for (const [key, token] of Object.entries(tokens)) {
      map.set(getCSSVariableName(group, key), token.value);
    }
  }

  return map;
}

export function parseTokenFile(file: TokenFile): { dark: TokenMap; light: TokenMap } {
  return {
    dark: parseGroups(file),
    light: file.light ? parseGroups(file.light) : new Map<string, string>(),
  };
}
