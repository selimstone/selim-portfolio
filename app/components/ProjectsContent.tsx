
"use client";

import { useState } from "react";

const projects = [
  {
    name: "JARVIS",
    description:
      "An AI-powered personal assistant with voice interaction, intelligent commands and desktop automation.",
    stack: ["Python", "Artificial Intelligence", "Automation"],
    year: "2026",
    status: "In Development",
    categories: ["AI", "Open Source"],
    href: "https://github.com/selimstone/JARVIS",
  },
  {
    name: "Aktaş İnşaat",
    description:
      "A modern website and management dashboard built for a construction and building materials business.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    year: "2026",
    status: "Live",
    categories: ["Web"],
    href: "https://www.aktasyapi.net.tr",
  },
  {
    name: "Spotify Now Playing SVG",
    description:
      "A dynamic SVG card system that displays currently playing Spotify tracks with multiple visual styles and themes.",
    stack: ["TypeScript", "Preact", "Spotify API", "Vercel"],
    year: "2026",
    status: "Maintained",
    categories: ["Web", "Open Source"],
    href: "https://github.com/selimstone/spotify-now-playing-svg",
  },
  {
    name: "MeshSync",
    description:
      "A Rust-based peer-to-peer synchronization engine with authenticated QUIC transport, LAN discovery and SQLite-backed operation storage.",
    stack: ["Rust", "QUIC", "SQLite", "CRDT"],
    year: "2026",
    status: "Maintained",
    categories: ["Open Source"],
    href: "https://github.com/selimstone/meshsync",
  },
];

const filters = ["All", "Web", "AI", "Open Source"];

export default function ProjectsContent() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeFilter)
        );

  return (
    <section className="projects-v2">
      <div className="projects-v2-heading">
        <div>
          <span className="projects-v2-kicker">
            SELECTED WORK
          </span>

          <h1>
            Projects<span>.</span>
          </h1>

          <p>
            Things I&apos;ve built, collaborated on or continue to work on.
          </p>
        </div>

        <div className="projects-v2-counter">
          <strong>
            {String(visibleProjects.length).padStart(2, "0")}
          </strong>
          <span>PROJECTS</span>
        </div>
      </div>

      <div className="projects-v2-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={
              activeFilter === filter ? "is-active" : ""
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-v2-list">
        {visibleProjects.map((project, index) => (
          <article className="projects-v2-item" key={project.name}>
            <div className="projects-v2-index">
              {String(index + 1).padStart(2, "0")}
            </div>

            <div className="projects-v2-main">
              <div className="projects-v2-meta">
                <span>{project.categories.join(" / ")}</span>
                <span className="projects-v2-separator">·</span>
                <span>{project.year}</span>
              </div>

              <h2>{project.name}</h2>

              <p className="projects-v2-description">
                {project.description}
              </p>

              <div className="projects-v2-stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="projects-v2-aside">
              <span
                className={`projects-v2-status ${
                  project.status === "Live"
                    ? "is-live"
                    : project.status === "Maintained"
                    ? "is-maintained"
                    : "is-development"
                }`}
              >
                <i />
                {project.status}
              </span>

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="projects-v2-link"
                aria-label={`View ${project.name}`}
              >
                ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="projects-v2-bottom">
        <span>MORE PROJECTS COMING SOON</span>
        <span>{String(projects.length).padStart(2, "0")} TOTAL</span>
      </div>
    </section>
  );
}
