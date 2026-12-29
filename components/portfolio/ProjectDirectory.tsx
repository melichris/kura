"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

import type { Project } from "../../lib/types/portfolio";

type ProjectDirectoryStyle = CSSProperties & Record<`--${string}`, string>;

type ProjectDirectoryProps = {
  projects: Project[];
};

const directoryStyle: ProjectDirectoryStyle = {
  "--directory-header-padding-top": "32px",
  "--directory-header-padding-x": "40px",
  "--directory-header-padding-bottom": "24px",
  "--directory-title-size": "2rem",
  "--directory-intro-size": "0.9rem",
  "--directory-count-size": "0.85rem",
  "--directory-filter-gap": "8px",
  "--directory-controls-gap": "12px",
  "--directory-controls-padding-bottom": "24px",
  "--directory-search-width": "240px",
  "--directory-search-padding-y": "8px",
  "--directory-search-padding-x": "16px",
  "--directory-filter-padding-y": "8px",
  "--directory-filter-padding-x": "16px",
  "--directory-row-padding-y": "24px",
  "--directory-row-padding-x": "40px",
  "--directory-row-gap": "16px",
  "--directory-number-size": "0.85rem",
  "--directory-tag-size": "0.7rem",
  "--directory-tag-margin-bottom": "4px",
  "--directory-title-size-row": "1.1rem",
  "--directory-description-size": "0.85rem",
  "--directory-role-size": "0.8rem",
  "--directory-role-margin-top": "2px",
  "--directory-actions-gap": "12px",
  "--directory-action-size": "0.85rem",
  "--directory-quick-details-padding-y": "6px",
  "--directory-quick-details-padding-x": "16px",
  "--directory-quick-details-size": "0.8rem",
  "--directory-filter-pill-radius": "9999px",
  minHeight: 0,
  overflow: "hidden",
};

const searchStyle: ProjectDirectoryStyle = {
  boxSizing: "border-box",
  border: "1px solid var(--color-card-border)",
  borderRadius: "8px",
  padding: "var(--directory-search-padding-y) var(--directory-search-padding-x)",
  background: "var(--color-card-bg)",
  color: "var(--color-text-primary)",
  fontFamily: "var(--font-body)",
};

export function ProjectDirectory({ projects }: ProjectDirectoryProps) {
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const companies = Array.from(new Set(projects.map((project) => project.company)));
  const normalizedSearch = search.trim().toLowerCase();
  const filteredProjects = projects.filter((project) => {
    const matchesCompany =
      selectedCompany === null || project.company === selectedCompany;
    const matchesSearch =
      normalizedSearch === "" ||
      [project.title, project.description, ...project.tags].some((field) =>
      field.toLowerCase().includes(normalizedSearch),
      );

    return matchesCompany && matchesSearch;
  });

  return (
    <div className="kura-project-directory-viewport" style={directoryStyle}>
      <div className="kura-project-directory">
        <header className="kura-project-directory-header">
          <p className="kura-project-directory-label">PROJECT DIRECTORY</p>
          <h3 className="kura-project-directory-title">All work &amp; contributions</h3>
          <div className="kura-project-directory-intro-row">
            <p>Browse by company, or search by project name, discipline, or technology.</p>
            <span>{projects.length} entries</span>
          </div>
        </header>

        <div className="kura-project-directory-controls">
          <div
            aria-label="Filter projects by company"
            className="kura-project-directory-filters"
            role="group"
          >
            <button
              aria-pressed={selectedCompany === null}
              className={
                selectedCompany === null
                  ? "kura-project-directory-filter is-active"
                  : "kura-project-directory-filter"
              }
              onClick={() => setSelectedCompany(null)}
              type="button"
            >
              All
            </button>
            {companies.map((company) => (
              <button
                aria-pressed={selectedCompany === company}
                className={
                  selectedCompany === company
                    ? "kura-project-directory-filter is-active"
                    : "kura-project-directory-filter"
                }
                key={company}
                onClick={() => setSelectedCompany(company)}
                type="button"
              >
                {company}
              </button>
            ))}
          </div>

          <label className="kura-project-directory-search-label">
            <span className="kura-project-directory-visually-hidden">Search projects and skills</span>
            <input
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects, skills..."
              style={searchStyle}
              type="search"
              value={search}
            />
          </label>
        </div>

        <div className="kura-project-directory-list">
          {filteredProjects.map((project, index) => (
            <article className="kura-project-directory-row" key={project.id}>
              <span className="kura-project-directory-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="kura-project-directory-copy">
                <p className="kura-project-directory-row-tag">
                  {project.company} · {project.category}
                </p>
                <h4 className="kura-project-directory-row-title">{project.title}</h4>
                <p className="kura-project-directory-row-description">{project.description}</p>
                <p className="kura-project-directory-row-role">{project.role}</p>
              </div>
              <div className="kura-project-directory-actions">
                <a href="#">Case study</a>
                <button aria-label={`Quick details for ${project.title}`} type="button">
                  Quick details
                </button>
              </div>
            </article>
          ))}
          {filteredProjects.length === 0 ? (
            <p className="kura-project-directory-empty">No projects match your search.</p>
          ) : null}
        </div>
      </div>

      <style>{`
        .kura-project-directory {
          border: 1px solid var(--color-card-border);
          border-radius: var(--spacing-card-radius);
          background: var(--color-bg);
        }

        .kura-project-directory-header {
          padding: var(--directory-header-padding-top) var(--directory-header-padding-x)
            var(--directory-header-padding-bottom);
        }

        .kura-project-directory-label {
          margin: 0 0 12px;
          color: var(--color-accent);
          font-family: var(--font-body);
          font-size: var(--font-size-label);
          letter-spacing: var(--letter-spacing-label);
          text-transform: uppercase;
        }

        .kura-project-directory-title {
          margin: 0 0 16px;
          color: var(--color-text-primary);
          font-family: var(--font-heading);
          font-size: var(--directory-title-size);
          font-weight: var(--font-weight-heading);
        }

        .kura-project-directory-intro-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--directory-controls-gap);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: var(--directory-intro-size);
        }

        .kura-project-directory-intro-row p {
          margin: 0;
        }

        .kura-project-directory-intro-row span {
          flex: 0 0 auto;
          font-size: var(--directory-count-size);
        }

        .kura-project-directory-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--directory-controls-gap);
          padding: 0 var(--directory-header-padding-x) var(--directory-controls-padding-bottom);
        }

        .kura-project-directory-filters {
          display: flex;
          flex-wrap: wrap;
          gap: var(--directory-filter-gap);
        }

        .kura-project-directory-filter {
          border: 1px solid var(--color-card-border);
          border-radius: var(--directory-filter-pill-radius);
          padding: var(--directory-filter-padding-y) var(--directory-filter-padding-x);
          background: transparent;
          color: var(--color-text-muted);
          font-family: var(--font-body);
          cursor: pointer;
        }

        .kura-project-directory-filter.is-active {
          border-color: var(--color-accent);
          background: var(--color-accent);
          color: var(--color-text-dark);
        }

        .kura-project-directory-search-label {
          flex: 0 0 auto;
        }

        .kura-project-directory-search-label input::placeholder {
          color: var(--color-text-muted);
        }

        .kura-project-directory-search-label input {
          width: var(--directory-search-width);
        }

        .kura-project-directory-row {
          display: grid;
          grid-template-columns: 32px minmax(0, 1fr) auto;
          align-items: center;
          gap: var(--directory-row-gap);
          border-bottom: 1px solid var(--color-card-border);
          padding: var(--directory-row-padding-y) var(--directory-row-padding-x);
        }

        .kura-project-directory-row:last-child {
          border-bottom: 0;
        }

        .kura-project-directory-number {
          color: var(--color-text-muted);
          font-family: monospace;
          font-size: var(--directory-number-size);
        }

        .kura-project-directory-copy {
          min-width: 0;
        }

        .kura-project-directory-row-tag {
          margin: 0 0 var(--directory-tag-margin-bottom);
          color: var(--color-accent);
          font-family: var(--font-body);
          font-size: var(--directory-tag-size);
          letter-spacing: var(--letter-spacing-label);
          text-transform: uppercase;
        }

        .kura-project-directory-row-title {
          margin: 0 0 4px;
          color: var(--color-text-primary);
          font-family: var(--font-heading);
          font-size: var(--directory-title-size-row);
          font-weight: 700;
        }

        .kura-project-directory-row-description,
        .kura-project-directory-row-role {
          margin: 0;
          color: var(--color-text-muted);
          font-family: var(--font-body);
        }

        .kura-project-directory-row-description {
          font-size: var(--directory-description-size);
        }

        .kura-project-directory-row-role {
          margin-top: var(--directory-role-margin-top);
          font-size: var(--directory-role-size);
        }

        .kura-project-directory-actions {
          display: flex;
          align-items: center;
          gap: var(--directory-actions-gap);
          font-family: var(--font-body);
        }

        .kura-project-directory-actions a {
          color: var(--color-accent);
          font-size: var(--directory-action-size);
          text-decoration: none;
        }

        .kura-project-directory-actions a:hover {
          text-decoration: underline;
        }

        .kura-project-directory-actions button {
          border: 1px solid var(--color-card-border);
          border-radius: var(--border-button-border-radius);
          padding: var(--directory-quick-details-padding-y)
            var(--directory-quick-details-padding-x);
          background: transparent;
          color: var(--color-text-primary);
          font-family: var(--font-body);
          font-size: var(--directory-quick-details-size);
          cursor: pointer;
        }

        .kura-project-directory-empty {
          margin: 0;
          border-top: 1px solid var(--color-card-border);
          padding: var(--directory-row-padding-y) var(--directory-row-padding-x);
          color: var(--color-text-muted);
          font-family: var(--font-body);
        }

        .kura-project-directory-visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          clip-path: inset(50%);
        }

        @media (max-width: 767px) {
          .kura-project-directory-controls {
            align-items: stretch;
            flex-direction: column;
          }

          .kura-project-directory-search-label,
          .kura-project-directory-search-label input {
            width: 100%;
          }

          .kura-project-directory-intro-row {
            align-items: flex-start;
            flex-direction: column;
          }

          .kura-project-directory-row {
            grid-template-columns: 32px minmax(0, 1fr);
          }

          .kura-project-directory-actions {
            grid-column: 2;
          }
        }
      `}</style>
    </div>
  );
}
