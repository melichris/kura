import type { TokenMap } from "./parser";

const DEFAULT_CSS = `:root {
  --color-bg: #0b0e12;
  --color-accent: #c8f135;
  --color-text-primary: #ffffff;
  --color-text-muted: #888888;
  --font-heading: 'Syne', sans-serif;
  --font-body: 'Inter', sans-serif;
}`;

function declarations(tokenMap: TokenMap): string {
  return Array.from(tokenMap.entries())
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join("\n");
}

export function generateRootCSS(tokenMap: TokenMap, lightMap?: TokenMap): string {
  if (tokenMap.size === 0) return DEFAULT_CSS;

  const darkDecls = declarations(tokenMap);
  if (!lightMap || lightMap.size === 0) {
    return `:root {\n${darkDecls}\n}`;
  }

  const lightDecls = declarations(lightMap);
  return `:root {
${darkDecls}
}

@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
${lightDecls}
  }
}

[data-theme="light"] {
${lightDecls}
}

[data-theme="dark"] {
${darkDecls}
}`;
}

export { DEFAULT_CSS };
