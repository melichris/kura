import type { CSSProperties } from "react";
import Image from "next/image";

import type { HeroContent } from "../../lib/types/sections";
import type { Portfolio } from "../../lib/types/user";

type HeroStyle = CSSProperties & Record<`--${string}`, string>;

type HeroSectionProps = {
  content: HeroContent;
  portfolio: Portfolio;
};

const heroStyle: HeroStyle = {
  "--hero-content-max-width": "var(--spacing-content-max-width)",
  "--hero-grid-gap": "6vw",
  "--hero-label-gap": "10px",
  "--hero-dot-size": "8px",
  "--hero-headline-margin-top": "32px",
  "--hero-headline-line-height": "0.98",
  "--hero-headline-letter-spacing": "-0.04em",
  "--hero-subtext-margin-top": "24px",
  "--hero-subtext-max-width": "480px",
  "--hero-subtext-line-height": "1.7",
  "--hero-button-row-margin-top": "40px",
  "--hero-button-gap": "16px",
  "--hero-button-padding-y": "14px",
  "--hero-button-padding-x": "28px",
  "--hero-button-border-width": "1.5px",
  "--hero-photo-max-width": "420px",
  "--hero-photo-height": "420px",
  "--hero-photo-overlay-padding-y": "8px",
  "--hero-photo-overlay-padding-x": "12px",
  "--hero-photo-meta-margin-top": "16px",
  "--hero-photo-meta-gap": "16px",
  "--hero-photo-meta-size": "0.7rem",
  "--hero-bottom-margin-top": "80px",
  "--hero-bottom-padding-top": "32px",
  "--hero-bottom-tag-gap": "16px",
  "--hero-mobile-photo-height": "300px",
  "--hero-mobile-headline-size": "clamp(2.5rem, 10vw, 4rem)",
  "--hero-button-hover-background": "color-mix(in srgb, var(--color-text-primary) 8%, transparent)",
  "--hero-photo-placeholder-background": "var(--color-card-bg)",
  width: "100%",
  minHeight: "100vh",
  boxSizing: "border-box",
  background: "var(--color-bg)",
  color: "var(--color-text-primary)",
  padding: "calc(var(--spacing-section-padding-y) + var(--spacing-navbar-height)) var(--spacing-section-padding-x) var(--spacing-section-padding-y)",
};

const heroInnerStyle: HeroStyle = {
  width: "100%",
  maxWidth: "var(--hero-content-max-width)",
  margin: "0 auto",
};

function getInitials(portfolio: Portfolio): string {
  const name = portfolio.display_name?.trim() || portfolio.slug;
  return name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function HeroSection({ content, portfolio }: HeroSectionProps) {
  const headline3Text = content.headline_3.slice(0, -1);
  const headline3LastCharacter = content.headline_3.slice(-1);
  const initials = getInitials(portfolio);

  return (
    <section aria-labelledby="hero-heading" className="kura-hero" id="hero" style={heroStyle}>
      <div className="kura-hero-inner" style={heroInnerStyle}>
        <div className="kura-hero-grid">
          <div className="kura-hero-copy">
            <div className="kura-hero-label">
              <span aria-hidden="true" className="kura-hero-label-dot" />
              <span>{content.label}</span>
            </div>

            <h1 className="kura-hero-headline" id="hero-heading">
              <span>{content.headline_1}</span>
              <span>
                <em>{content.headline_2_italic}</em>{" "}
                {content.headline_2_suffix}
              </span>
              <span>
                {headline3Text}
                {headline3LastCharacter ? (
                  <span className="kura-hero-accent">{headline3LastCharacter}</span>
                ) : null}
              </span>
            </h1>

            {content.subtext ? <p className="kura-hero-subtext">{content.subtext}</p> : null}

            <div className="kura-hero-buttons">
              <a className="kura-hero-button kura-hero-button-primary" href={content.cta_primary_url}>
                {content.cta_primary_label}
              </a>
              <a className="kura-hero-button kura-hero-button-secondary" href={content.cta_secondary_url}>
                {content.cta_secondary_label}
              </a>
            </div>
          </div>

          <div className="kura-hero-photo-column">
            <div className="kura-hero-photo">
              {portfolio.avatar_url ? (
                <Image
                  alt={portfolio.display_name ?? portfolio.slug}
                  className="kura-hero-avatar"
                  fill
                  sizes="(max-width: 767px) 100vw, 420px"
                  src={portfolio.avatar_url}
                />
              ) : (
                <div aria-label={`${portfolio.display_name ?? portfolio.slug} initials`} className="kura-hero-placeholder">
                  {initials}
                </div>
              )}
              <span className="kura-hero-photo-overlay">{content.photo_overlay}</span>
            </div>

            <div className="kura-hero-photo-meta">
              <span>THINK, BUILD, IMPROVE</span>
              <span>EST. DOUALA, CM</span>
            </div>
          </div>
        </div>

        <div className="kura-hero-bottom-row">
          {content.bottom_tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <style>{`
        .kura-hero-grid {
          display: grid;
          grid-template-columns: 55% 45%;
          gap: var(--hero-grid-gap);
          align-items: center;
        }

        .kura-hero-label {
          display: flex;
          align-items: center;
          gap: var(--hero-label-gap);
          color: var(--color-accent);
          font-family: var(--font-body);
          font-size: var(--font-size-label);
          letter-spacing: var(--letter-spacing-label);
          text-transform: uppercase;
        }

        .kura-hero-label-dot {
          width: var(--hero-dot-size);
          height: var(--hero-dot-size);
          flex: 0 0 auto;
          border-radius: 50%;
          background: var(--color-accent);
        }

        .kura-hero-headline {
          display: flex;
          flex-direction: column;
          margin: var(--hero-headline-margin-top) 0 0;
          color: var(--color-text-primary);
          font-family: var(--font-heading);
          font-size: var(--font-size-hero);
          font-weight: var(--font-weight-heading);
          letter-spacing: var(--hero-headline-letter-spacing);
          line-height: var(--hero-headline-line-height);
        }

        .kura-hero-headline em {
          color: var(--color-accent);
          font-style: italic;
        }

        .kura-hero-accent {
          color: var(--color-accent);
        }

        .kura-hero-subtext {
          max-width: var(--hero-subtext-max-width);
          margin: var(--hero-subtext-margin-top) 0 0;
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: 1.1rem;
          line-height: var(--hero-subtext-line-height);
        }

        .kura-hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: var(--hero-button-gap);
          margin-top: var(--hero-button-row-margin-top);
        }

        .kura-hero-button {
          border: var(--hero-button-border-width) solid transparent;
          border-radius: var(--border-button-border-radius);
          padding: var(--hero-button-padding-y) var(--hero-button-padding-x);
          font-family: var(--font-body);
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }

        .kura-hero-button-primary {
          background: var(--color-accent);
          color: var(--color-text-dark);
        }

        .kura-hero-button-primary:hover {
          filter: brightness(0.9);
        }

        .kura-hero-button-secondary {
          border-color: var(--color-text-primary);
          background: transparent;
          color: var(--color-text-primary);
        }

        .kura-hero-button-secondary:hover {
          background: var(--hero-button-hover-background);
        }

        .kura-hero-photo-column {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .kura-hero-photo {
          position: relative;
          width: 100%;
          max-width: var(--hero-photo-max-width);
          height: var(--hero-photo-height);
          overflow: hidden;
          border: 2px dashed var(--color-card-border);
          border-radius: var(--spacing-avatar-radius);
          background: var(--hero-photo-placeholder-background);
          box-sizing: border-box;
        }

        .kura-hero-avatar,
        .kura-hero-placeholder {
          width: 100%;
          height: 100%;
        }

        .kura-hero-avatar {
          display: block;
          object-fit: cover;
        }

        .kura-hero-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-muted);
          font-family: var(--font-heading);
          font-size: 4rem;
        }

        .kura-hero-photo-overlay {
          position: absolute;
          right: 0;
          bottom: 0;
          padding: var(--hero-photo-overlay-padding-y) var(--hero-photo-overlay-padding-x);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--font-size-label);
        }

        .kura-hero-photo-meta {
          display: flex;
          justify-content: space-between;
          width: 100%;
          max-width: var(--hero-photo-max-width);
          gap: var(--hero-photo-meta-gap);
          margin-top: var(--hero-photo-meta-margin-top);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--hero-photo-meta-size);
          letter-spacing: var(--letter-spacing-label);
          text-transform: uppercase;
        }

        .kura-hero-bottom-row {
          display: flex;
          justify-content: space-between;
          gap: var(--hero-bottom-tag-gap);
          margin-top: var(--hero-bottom-margin-top);
          border-top: 1px solid var(--color-card-border);
          padding-top: var(--hero-bottom-padding-top);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--font-size-label);
          letter-spacing: var(--letter-spacing-label);
          text-transform: uppercase;
        }

        @media (max-width: 767px) {
          .kura-hero-grid {
            grid-template-columns: 1fr;
          }

          .kura-hero-headline {
            font-size: var(--hero-mobile-headline-size);
          }

          .kura-hero-photo-column {
            align-items: stretch;
          }

          .kura-hero-photo {
            max-width: none;
            max-height: var(--hero-mobile-photo-height);
          }

          .kura-hero-photo-meta {
            max-width: none;
          }

          .kura-hero-bottom-row {
            flex-direction: column;
            gap: 8px;
          }
        }
      `}</style>
    </section>
  );
}
