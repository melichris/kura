import type { CSSProperties } from "react";

import type { AboutContent } from "../../lib/types/sections";

type AboutStyle = CSSProperties & Record<`--${string}`, string>;

type AboutSectionProps = {
  content: AboutContent;
};

const aboutStyle: AboutStyle = {
  "--about-content-max-width": "var(--spacing-content-max-width)",
  "--about-label-margin-bottom": "48px",
  "--about-grid-gap": "80px",
  "--about-headline-size": "clamp(2.5rem, 4vw, 3.5rem)",
  "--about-italic-size": "clamp(1.8rem, 3vw, 2.5rem)",
  "--about-body-primary-size": "1.2rem",
  "--about-body-primary-line-height": "1.8",
  "--about-body-secondary-size": "0.95rem",
  "--about-body-secondary-line-height": "1.7",
  "--about-body-margin-bottom": "24px",
  "--about-body-secondary-margin-bottom": "32px",
  width: "100%",
  boxSizing: "border-box",
  background: "var(--color-bg-cream)",
  color: "var(--color-text-dark)",
  padding: "var(--spacing-section-padding-y) var(--spacing-section-padding-x)",
};

const aboutInnerStyle: AboutStyle = {
  width: "100%",
  maxWidth: "var(--about-content-max-width)",
  margin: "0 auto",
};

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section aria-labelledby="about-heading" className="kura-about" id="about" style={aboutStyle}>
      <div className="kura-about-inner" style={aboutInnerStyle}>
        <p className="kura-about-label">{content.section_label}</p>

        <div className="kura-about-grid">
          <div className="kura-about-heading-column">
            <h2 className="kura-about-headline" id="about-heading">
              <span>{content.headline}</span>
              <em>{content.headline_italic}</em>
            </h2>
          </div>

          <div className="kura-about-copy">
            <p className="kura-about-body-primary">{content.body_1}</p>
            <p className="kura-about-body-secondary">{content.body_2}</p>
            {content.github_link_url ? (
              <a
                className="kura-about-link"
                href={content.github_link_url}
                rel="noreferrer"
                target="_blank"
              >
                {content.github_link_label}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <style>{`
        .kura-about-label {
          margin: 0 0 var(--about-label-margin-bottom);
          color: color-mix(in srgb, var(--color-text-dark) 70%, transparent);
          font-family: var(--font-body);
          font-size: var(--font-size-label);
          letter-spacing: var(--letter-spacing-label);
          text-transform: uppercase;
        }

        .kura-about-grid {
          display: grid;
          grid-template-columns: 40% 55%;
          gap: var(--about-grid-gap);
        }

        .kura-about-headline {
          display: flex;
          flex-direction: column;
          margin: 0;
          color: var(--color-text-dark);
          font-family: var(--font-heading);
          font-size: var(--about-headline-size);
          font-weight: var(--font-weight-heading);
          line-height: 1.08;
        }

        .kura-about-headline em {
          color: color-mix(in srgb, var(--color-text-dark) 68%, transparent);
          font-size: var(--about-italic-size);
          font-style: italic;
          line-height: 1.15;
        }

        .kura-about-copy {
          min-width: 0;
        }

        .kura-about-body-primary,
        .kura-about-body-secondary {
          margin: 0;
          font-family: var(--font-body);
        }

        .kura-about-body-primary {
          margin-bottom: var(--about-body-margin-bottom);
          color: var(--color-text-dark);
          font-size: var(--about-body-primary-size);
          line-height: var(--about-body-primary-line-height);
        }

        .kura-about-body-secondary {
          margin-bottom: var(--about-body-secondary-margin-bottom);
          color: color-mix(in srgb, var(--color-text-dark) 78%, transparent);
          font-size: var(--about-body-secondary-size);
          line-height: var(--about-body-secondary-line-height);
        }

        .kura-about-link {
          color: var(--color-text-dark);
          font-family: var(--font-body);
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 4px;
          transition: color 0.2s;
        }

        .kura-about-link:hover {
          color: var(--color-text-dark);
          filter: brightness(0.65);
        }

        @media (max-width: 767px) {
          .kura-about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
