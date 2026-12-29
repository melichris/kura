"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

import type { Project } from "../../lib/types/portfolio";
import type { WorkContent } from "../../lib/types/sections";
import { ProjectCard } from "./ProjectCard";
import { ProjectDirectory } from "./ProjectDirectory";

type WorkSectionStyle = CSSProperties & Record<`--${string}`, string>;

type WorkSectionProps = {
  content: WorkContent;
  projects: Project[];
};

const sectionStyle: WorkSectionStyle = {
  "--work-content-max-width": "var(--spacing-content-max-width)",
  "--work-label-margin-bottom": "24px",
  "--work-header-body-margin-top": "48px",
  "--work-heading-size": "clamp(2rem, 3.5vw, 3rem)",
  "--work-heading-line-height": "1.08",
  "--work-body-size": "1rem",
  "--work-body-line-height": "1.75",
  "--work-grid-margin-top": "64px",
  "--work-grid-gap": "24px",
  "--work-archive-margin-top": "48px",
  "--work-archive-padding-y": "32px",
  "--work-archive-padding-x": "40px",
  "--work-archive-heading-size": "1.3rem",
  "--work-archive-description-size": "0.9rem",
  "--work-archive-description-margin-top": "6px",
  "--work-archive-button-padding-y": "12px",
  "--work-archive-button-padding-x": "24px",
  "--work-archive-button-size": "0.9rem",
  width: "100%",
  boxSizing: "border-box",
  background: "var(--color-bg)",
  color: "var(--color-text-primary)",
  padding: "var(--spacing-section-padding-y) var(--spacing-section-padding-x)",
};

const innerStyle: WorkSectionStyle = {
  width: "100%",
  maxWidth: "var(--work-content-max-width)",
  margin: "0 auto",
};

const archiveStyle: WorkSectionStyle = {
  marginTop: "var(--work-archive-margin-top)",
  border: "1px solid var(--color-card-border)",
  borderRadius: "var(--spacing-card-radius)",
  padding: "var(--work-archive-padding-y) var(--work-archive-padding-x)",
  background:
    "color-mix(in srgb, var(--color-bg) 60%, var(--color-card-bg))",
};

const archiveButtonStyle: WorkSectionStyle = {
  flex: "0 0 auto",
  border: "0",
  borderRadius: "var(--border-button-border-radius)",
  padding: "var(--work-archive-button-padding-y) var(--work-archive-button-padding-x)",
  background: "var(--color-accent)",
  color: "var(--color-text-dark)",
  fontFamily: "var(--font-body)",
  fontSize: "var(--work-archive-button-size)",
  fontWeight: 700,
  cursor: "pointer",
};

export function WorkSection({ content, projects }: WorkSectionProps) {
  const [showArchive, setShowArchive] = useState(false);
  const featuredProjects = projects.filter((project) => project.is_featured);
  const headline2 = content.headline_2.replace(/\.$/, "");

  return (
    <section aria-labelledby="work-heading" className="kura-work" id="work" style={sectionStyle}>
      <div className="kura-work-inner" style={innerStyle}>
        <div className="kura-work-header">
          <div className="kura-work-heading-column">
            <p className="kura-work-label">{content.section_label}</p>
            <h2 className="kura-work-headline" id="work-heading">
              <span>{content.headline_1}</span>
              <span>
                {headline2}
                <span className="kura-work-accent">.</span>
              </span>
            </h2>
          </div>
          <p className="kura-work-intro">{content.body}</p>
        </div>

        <div className="kura-work-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {content.show_archive ? (
          <>
            <div className="kura-work-archive" style={archiveStyle}>
              <div className="kura-work-archive-copy">
                <h3>There&apos;s more behind the work.</h3>
                <p>
                  Explore the wider project archive, including internal initiatives and client
                  collaborations.
                </p>
              </div>
              <button
                aria-controls="work-project-directory"
                aria-expanded={showArchive}
                onClick={() => setShowArchive((current) => !current)}
                style={archiveButtonStyle}
                type="button"
              >
                {showArchive ? "Hide full archive" : "View all projects"}
              </button>
            </div>
            <div
              aria-hidden={!showArchive}
              className={
                showArchive
                  ? "kura-work-directory is-open"
                  : "kura-work-directory"
              }
              id="work-project-directory"
              inert={!showArchive}
            >
              <ProjectDirectory projects={projects} />
            </div>
          </>
        ) : null}
      </div>

      <style>{`
        .kura-work-header {
          display: grid;
          grid-template-columns: 50% 45%;
          justify-content: space-between;
        }

        .kura-work-label {
          margin: 0 0 var(--work-label-margin-bottom);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--font-size-label);
          letter-spacing: var(--letter-spacing-label);
          text-transform: uppercase;
        }

        .kura-work-headline {
          display: flex;
          flex-direction: column;
          margin: 0;
          color: var(--color-text-primary);
          font-family: var(--font-heading);
          font-size: var(--work-heading-size);
          font-weight: var(--font-weight-heading);
          line-height: var(--work-heading-line-height);
        }

        .kura-work-accent {
          color: var(--color-accent);
        }

        .kura-work-intro {
          margin: var(--work-header-body-margin-top) 0 0;
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--work-body-size);
          line-height: var(--work-body-line-height);
        }

        .kura-work-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--work-grid-gap);
          margin-top: var(--work-grid-margin-top);
        }

        .kura-work-archive-copy h3 {
          margin: 0;
          color: var(--color-text-primary);
          font-family: var(--font-heading);
          font-size: var(--work-archive-heading-size);
          font-weight: 700;
        }

        .kura-work-directory {
          display: grid;
          grid-template-rows: 0fr;
          margin-top: 0;
          transition: grid-template-rows 0.3s ease, margin-top 0.3s ease;
        }

        .kura-work-directory.is-open {
          grid-template-rows: 1fr;
          margin-top: 32px;
        }

        .kura-work-archive {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .kura-work-archive-copy p {
          margin: var(--work-archive-description-margin-top) 0 0;
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--work-archive-description-size);
          line-height: 1.6;
        }

        .kura-work-archive button:hover {
          filter: brightness(0.9);
        }

        @media (max-width: 767px) {
          .kura-work-header {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .kura-work-intro {
            margin-top: 0;
          }

          .kura-work-grid {
            grid-template-columns: 1fr;
          }

          .kura-work-archive {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .kura-work-directory {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
