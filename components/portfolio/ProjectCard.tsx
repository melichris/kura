import type { CSSProperties } from "react";

import type { Project } from "../../lib/types/portfolio";
import type { Json } from "../../lib/types/database.types";

type ProjectCardStyle = CSSProperties & Record<`--${string}`, string>;

type ProjectLink = {
  label: string;
  url: string;
};

type ProjectCardProps = {
  project: Project;
};

const cardStyle: ProjectCardStyle = {
  "--project-card-banner-height": "160px",
  "--project-card-abbreviation-size": "5rem",
  "--project-card-abbreviation-letter-spacing": "-0.02em",
  "--project-card-body-padding": "var(--spacing-card-padding)",
  "--project-card-tagline-size": "0.7rem",
  "--project-card-tagline-letter-spacing": "0.12em",
  "--project-card-title-margin-bottom": "6px",
  "--project-card-role-size": "0.9rem",
  "--project-card-role-margin-bottom": "12px",
  "--project-card-description-size": "0.9rem",
  "--project-card-description-line-height": "1.65",
  "--project-card-description-margin-bottom": "16px",
  "--project-card-tags-gap": "8px",
  "--project-card-tags-margin-bottom": "20px",
  "--project-card-tag-padding-y": "4px",
  "--project-card-tag-padding-x": "12px",
  "--project-card-tag-size": "0.75rem",
  "--project-card-links-gap": "16px",
  "--project-card-link-size": "0.85rem",
  "--project-card-reference-size": "0.75rem",
  "--project-card-decoration-one-width": "120px",
  "--project-card-decoration-one-height": "80px",
  "--project-card-decoration-two-width": "80px",
  "--project-card-decoration-two-height": "56px",
  "--project-card-decoration-border-width": "1.5px",
  height: "100%",
  overflow: "hidden",
  borderRadius: "var(--spacing-card-radius)",
  background: "var(--color-card-bg)",
  transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
};

const bodyStyle: ProjectCardStyle = {
  display: "flex",
  flexDirection: "column",
  height: "calc(100% - var(--project-card-banner-height))",
  boxSizing: "border-box",
  padding: "var(--project-card-body-padding)",
};

function getProjectLinks(value: Json): ProjectLink[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((entry) => {
    if (entry === null || Array.isArray(entry) || typeof entry !== "object") {
      return [];
    }

    const label = entry.label;
    const url = entry.url;

    if (typeof label !== "string" || typeof url !== "string") {
      return [];
    }

    return [{ label, url }];
  });
}

function getGradientToken(gradient: string): string {
  const tokens: Record<string, string> = {
    green: "--gradient-card-green",
    orange: "--gradient-card-orange",
    blue: "--gradient-card-blue",
    purple: "--gradient-card-purple",
    teal: "--gradient-card-teal",
    gold: "--gradient-card-gold",
  };
  const token = tokens[gradient];

  if (!token) {
    throw new Error(`Unsupported project card gradient: ${gradient}`);
  }

  return `var(${token})`;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const links = getProjectLinks(project.links).slice(0, 2);
  const bannerStyle: ProjectCardStyle = {
    "--project-card-gradient": getGradientToken(project.card_gradient),
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "var(--project-card-banner-height)",
    overflow: "hidden",
    background: "var(--project-card-gradient)",
  };

  return (
    <article className="kura-project-card" style={cardStyle}>
      <div className="kura-project-card-banner" style={bannerStyle}>
        <span aria-hidden="true" className="kura-project-card-decoration kura-project-card-decoration-one" />
        <span aria-hidden="true" className="kura-project-card-decoration kura-project-card-decoration-two" />
        <span className="kura-project-card-abbreviation">{project.abbreviation}</span>
      </div>

      <div className="kura-project-card-body" style={bodyStyle}>
        <p className="kura-project-card-tagline">
          {project.company} · {project.category}
        </p>
        <h3 className="kura-project-card-title">{project.title}</h3>
        <p className="kura-project-card-role">{project.role}</p>
        <p className="kura-project-card-description">{project.description}</p>

        <ul aria-label={`${project.title} technologies and skills`} className="kura-project-card-tags">
          {project.tags.slice(0, 3).map((tag) => (
            <li className="kura-project-card-tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className="kura-project-card-links">
          <div className="kura-project-card-link-list">
            {links.map((link) => (
              <a href={link.url} key={`${link.label}-${link.url}`}>
                {link.label}
              </a>
            ))}
          </div>
          <span className="kura-project-card-reference">Public reference</span>
        </div>
      </div>

      <style>{`
        .kura-project-card {
          border: 1px solid var(--color-card-border);
        }

        .kura-project-card:hover {
          border-color: var(--color-accent);
          transform: translateY(-4px);
          box-shadow: var(--shadow-card-hover);
        }

        .kura-project-card-abbreviation {
          z-index: 2;
          color: color-mix(in srgb, var(--color-text-primary) 90%, transparent);
          font-family: var(--font-heading);
          font-size: var(--project-card-abbreviation-size);
          font-weight: var(--font-weight-heading);
          letter-spacing: var(--project-card-abbreviation-letter-spacing);
        }

        .kura-project-card-decoration {
          position: absolute;
          z-index: 1;
          border: var(--project-card-decoration-border-width) solid
            color-mix(in srgb, var(--color-text-primary) 12%, transparent);
        }

        .kura-project-card-decoration-one {
          top: 20px;
          right: 20px;
          width: var(--project-card-decoration-one-width);
          height: var(--project-card-decoration-one-height);
          border-radius: 12px;
          transform: rotate(15deg);
        }

        .kura-project-card-decoration-two {
          bottom: 16px;
          left: 24px;
          width: var(--project-card-decoration-two-width);
          height: var(--project-card-decoration-two-height);
          border-radius: 8px;
          transform: rotate(-10deg);
        }

        .kura-project-card-body {
          min-height: 300px;
        }

        .kura-project-card-tagline {
          margin: 0 0 10px;
          color: var(--color-accent);
          font-family: var(--font-body);
          font-size: var(--project-card-tagline-size);
          letter-spacing: var(--project-card-tagline-letter-spacing);
          text-transform: uppercase;
        }

        .kura-project-card-title {
          margin: 0 0 var(--project-card-title-margin-bottom);
          color: var(--color-text-primary);
          font-family: var(--font-heading);
          font-size: var(--font-size-card-title);
          font-weight: 700;
        }

        .kura-project-card-role {
          margin: 0 0 var(--project-card-role-margin-bottom);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--project-card-role-size);
          font-weight: 600;
        }

        .kura-project-card-description {
          margin: 0 0 var(--project-card-description-margin-bottom);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--project-card-description-size);
          line-height: var(--project-card-description-line-height);
        }

        .kura-project-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--project-card-tags-gap);
          margin: 0 0 var(--project-card-tags-margin-bottom);
          padding: 0;
          list-style: none;
        }

        .kura-project-card-tag {
          border: 1px solid var(--border-tag-border-color);
          border-radius: var(--border-button-border-radius);
          padding: var(--project-card-tag-padding-y) var(--project-card-tag-padding-x);
          background: transparent;
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--project-card-tag-size);
        }

        .kura-project-card-links {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: var(--project-card-links-gap);
          margin-top: auto;
        }

        .kura-project-card-link-list {
          display: flex;
          flex-wrap: wrap;
          gap: var(--project-card-links-gap);
        }

        .kura-project-card-link-list a {
          color: var(--color-accent);
          font-family: var(--font-body);
          font-size: var(--project-card-link-size);
          font-weight: 500;
          text-decoration: none;
        }

        .kura-project-card-link-list a:hover {
          text-decoration: underline;
        }

        .kura-project-card-reference {
          flex: 0 0 auto;
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--project-card-reference-size);
          text-align: right;
        }
      `}</style>
    </article>
  );
}
