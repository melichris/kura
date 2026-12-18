"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useState } from "react";

import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Selected work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

type NavBarStyle = CSSProperties & Record<`--${string}`, string>;

const navBarStyle: NavBarStyle = {
  "--navbar-z-index": "50",
  "--navbar-border-width": "1px",
  "--navbar-logo-size": "36px",
  "--navbar-logo-radius": "6px",
  "--navbar-logo-letter-size": "1.1rem",
  "--navbar-logo-weight": "800",
  "--navbar-logo-gap": "12px",
  "--navbar-dot-size": "6px",
  "--navbar-dot-offset": "-4px",
  "--navbar-link-size": "0.9rem",
  "--navbar-link-gap": "32px",
  "--navbar-link-transition": "0.2s",
  "--navbar-cta-border": "1px",
  "--navbar-cta-radius": "var(--border-button-border-radius)",
  "--navbar-cta-padding-y": "10px",
  "--navbar-cta-padding-x": "20px",
  "--navbar-cta-size": "0.85rem",
  "--navbar-hover-background": "rgba(255, 255, 255, 0.05)",
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: "var(--navbar-z-index)",
  height: "var(--spacing-navbar-height)",
  background: "var(--color-navbar-bg)",
  borderBottom: "var(--navbar-border-width) solid var(--color-navbar-border)",
};

const innerStyle: NavBarStyle = {
  height: "100%",
  width: "100%",
  maxWidth: "var(--spacing-content-max-width)",
  margin: "0 auto",
  padding: "0 var(--spacing-section-padding-x)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  boxSizing: "border-box",
};

const logoStyle: NavBarStyle = {
  display: "flex",
  alignItems: "center",
  gap: "var(--navbar-logo-gap)",
  position: "relative",
};

const logoBoxStyle: NavBarStyle = {
  width: "var(--navbar-logo-size)",
  height: "var(--navbar-logo-size)",
  background: "var(--color-logo-background, var(--color-text-primary))",
  borderRadius: "var(--navbar-logo-radius)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "var(--font-heading)",
  fontSize: "var(--navbar-logo-letter-size)",
  fontWeight: "var(--navbar-logo-weight)",
  color: "var(--color-logo-foreground, var(--color-bg))",
};

const logoTextStyle: NavBarStyle = {
  fontFamily: "var(--font-body)",
  fontSize: "var(--navbar-link-size)",
  color: "var(--color-text-primary)",
};

const dotStyle: NavBarStyle = {
  width: "var(--navbar-dot-size)",
  height: "var(--navbar-dot-size)",
  borderRadius: "50%",
  background: "var(--color-accent)",
  position: "absolute",
  left: 0,
  bottom: "var(--navbar-dot-offset)",
};

const linkStyle: NavBarStyle = {
  fontFamily: "var(--font-body)",
  fontSize: "var(--navbar-link-size)",
  color: "var(--color-text-primary)",
  textDecoration: "none",
  transition: "color var(--navbar-link-transition)",
};

const ctaStyle: NavBarStyle = {
  ...linkStyle,
  background: "var(--color-navbar-bg)",
  border: "var(--navbar-cta-border) solid var(--color-cta-border, var(--color-navbar-border))",
  borderRadius: "var(--navbar-cta-radius)",
  padding: "var(--navbar-cta-padding-y) var(--navbar-cta-padding-x)",
  fontSize: "var(--navbar-cta-size)",
  cursor: "pointer",
};

const actionsStyle: NavBarStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

export function NavBar({ slug }: { slug: string }) {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(
      (element): element is Element => element !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    const navHeight = Number.parseInt(
      getComputedStyle(document.documentElement).getPropertyValue(
        "--spacing-navbar-height",
      ),
      10,
    );
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", href);
  };

  return (
    <nav aria-label="Primary navigation" style={navBarStyle}>
      <div style={innerStyle}>
        <div style={logoStyle}>
          <div aria-hidden="true" style={logoBoxStyle}>
            {slug.charAt(0).toUpperCase()}
          </div>
          <span style={logoTextStyle}>{slug} / engineer</span>
          <span aria-hidden="true" style={dotStyle} />
        </div>

        <div className="kura-navbar-links" style={{ display: "flex", gap: "var(--navbar-link-gap)" }}>
          {NAV_LINKS.map((link) => (
            <a
              aria-current={activeSection === link.href ? "location" : undefined}
              href={link.href}
              key={link.href}
              onClick={(event) => handleClick(event, link.href)}
              style={{
                ...linkStyle,
                color:
                  activeSection === link.href
                    ? "var(--color-accent)"
                    : "var(--color-text-primary)",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="kura-navbar-actions" style={actionsStyle}>
          <ThemeToggle />
          <a href="#contact" onClick={(event) => handleClick(event, "#contact")} style={ctaStyle}>
            Let&apos;s talk
          </a>
        </div>
      </div>
      <style>{`
        .kura-navbar-links a:hover,
        .kura-navbar-actions a:hover {
          color: var(--color-accent) !important;
        }

        .kura-navbar-actions a:hover {
          background: var(--navbar-hover-background);
        }

        @media (max-width: 767px) {
          .kura-navbar-links {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
