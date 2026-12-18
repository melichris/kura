import { notFound } from "next/navigation";
import { Inter, Syne } from "next/font/google";
import type { ReactNode } from "react";

import { getPortfolioBySlug } from "../../lib/portfolio/getData";
import { DEFAULT_TOKEN_CSS } from "../../lib/tokens/defaults";
import { NavBar } from "../../components/portfolio/NavBar";

export const dynamic = "force-dynamic";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

const themeBootScript = `
(function() {
  try {
    var stored = localStorage.getItem('kura-theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.dataset.theme = stored;
    }
  } catch (e) {}
})();
`;

export default async function PortfolioLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const slug = process.env.DEFAULT_PORTFOLIO_SLUG ?? "melichris";
  const { portfolio, tokenCSS } = await getPortfolioBySlug(slug);

  if (!portfolio || !portfolio.is_published) {
    notFound();
  }

  const css = tokenCSS ?? DEFAULT_TOKEN_CSS;

  return (
    <html className={`${syne.variable} ${inter.variable}`} lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <style id="kura-tokens" dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body style={{ margin: 0, padding: 0, background: "var(--color-bg)" }}>
        <NavBar slug={portfolio.slug} />
        {children}
      </body>
    </html>
  );
}
