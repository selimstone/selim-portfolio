
"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
const projects = [
  {
    number: "01",
    name: "DeployPilot",
    category: "Infrastructure / DevOps",
    description:
      "A self-hosted deployment platform with a web control plane and lightweight Go agents. It orchestrates Docker-based deployments, build execution, and health checks on machines you control.",
    year: "2026",
    status: "Live",
    technologies: [
      "Go",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "GitHub App",
    ],
    filters: ["Open Source"],
    link: "https://deploypilot-dashboard-selimstones-projects.vercel.app/",
    githubLink: "https://github.com/selimstone/deploypilot",
    symbol: "DP",
    visual: "deploypilot",
  },
  {
    number: "02",
    name: "JARVIS",
    category: "Artificial Intelligence",
    description:
      "A Python desktop assistant combining Turkish voice interaction, speech recognition, AI-backed natural-language commands, and desktop automation in a single workflow.",
    year: "2026",
    status: "In Development",
    technologies: ["Python", "Artificial Intelligence", "Automation"],
    filters: ["AI", "Open Source"],
    link: "https://github.com/selimstone/JARVIS",
    symbol: "J",
    visual: "jarvis",
  },
  {
    number: "03",
    name: "Aktaş İnşaat",
    category: "Web Development",
    description:
      "A production website for a construction and building-materials business, with product categories, content management, and a Supabase-backed administration workflow.",
    year: "2026",
    status: "Live",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    filters: ["Web"],
    link: "https://www.aktasyapi.net.tr",
    symbol: "A",
    visual: "aktas",
  },
  {
    number: "04",
    name: "RepoLens",
    category: "Code Intelligence / Web Development",
    description:
      "A GitHub repository analysis platform that maps code structure, dependencies, and code health across JavaScript, TypeScript, Python, Java, and Go.",
    year: "2026",
    status: "Live",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tree-sitter",
      "Supabase",
    ],
    filters: ["Web", "Open Source"],
    link: "https://repolenstwo.vercel.app",
    githubLink: "https://github.com/selimstone/repolens",
    symbol: "R",
    visual: "repolens",
  },
{
  number: "05",
  name: "Spotify Now Playing SVG",
  category: "Open Source / Web Development",
  description:
    "An API-driven SVG and live-player toolkit that renders currently playing Spotify tracks in customizable themes and layouts for GitHub profiles, READMEs, and websites.",
  year: "2026",
  status: "Live",
  technologies: ["TypeScript", "Preact", "Spotify API", "Vercel"],
  filters: ["Web", "Open Source"],
  link: "https://spotify-now-playing-svg-phi.vercel.app/api?style=player&theme=dark&demo=true",
  githubLink: "https://github.com/selimstone/spotify-now-playing-svg",
  symbol: "♫",
  visual: "spotify",
},
  {
    number: "06",
    name: "Discord Profile",
    category: "Web Development",
    description:
      "A live Discord profile dashboard powered by Lanyard, bringing presence, online status, game activity, and Spotify playback into one compact real-time interface.",
    year: "2026",
    status: "Live",
    technologies: ["Next.js", "TypeScript", "React", "Lanyard API"],
    filters: ["Web", "Open Source"],
    link: "https://discord-profile-tau.vercel.app/",
    githubLink: "https://github.com/selimstone/discord-profile",
    symbol: "D",
    visual: "discord",
  },
  {
    number: "07",
    name: "MeshSync",
    category: "Distributed Systems / Open Source",
    description:
      "A Rust peer-to-peer synchronization engine built on authenticated QUIC connections, LAN discovery, and SQLite-backed operation logs, with cross-device interoperability still under validation.",
    year: "2026",
    status: "In Development",
    technologies: [
      "Rust",
      "QUIC",
      "Tokio",
      "SQLite",
      "CRDT",
      "mDNS",
    ],
    filters: ["Open Source"],
    link: "https://github.com/selimstone/meshsync",
    symbol: "M",
    visual: "meshsync",
  },
  {
    number: "08",
    name: "ProcMosaic",
    category: "System Tools / Process & Network Inspection",
    description:
      "A cross-platform Go CLI for read-only process, process-tree, and TCP/UDP connection inspection on Windows and Linux. Its native Collector services communicate over local IPC; additional tools provide SHA-256 hashing and process/network snapshots.",
    year: "2026",
    status: "In Development",
    technologies: [
      "Go",
      "Windows Service",
      "systemd",
      "Unix Sockets",
      "Named Pipes",
      "NETLINK_SOCK_DIAG",
    ],
    filters: ["Open Source"],
    link: "https://github.com/selimstone/procmosaic",
    symbol: "PM",
    visual: "procmosaic",
  },
  {
    number: "09",
    name: "SafeShare",
    category: "Security / Developer Tools",
    description:
      "A self-hosted file-sharing platform that encrypts files in the browser with AES-GCM, uploads authenticated ciphertext chunks, and decrypts them on the recipient's device. Each installation uses its own Supabase project.",
    year: "2026",
    status: "In Development",
    technologies: [
      "React",
      "TypeScript",
      "Web Crypto API",
      "Supabase",
      "PostgreSQL",
      "Edge Functions",
    ],
    filters: ["Web"],
    link: "https://github.com/selimstone/safeshare",
    symbol: "S",
    visual: "safeshare",
  },
  {
    number: "10",
    name: "ToolNest Kit",
    category: "Developer Tools / npm Package",
    description:
      "A reusable developer toolkit distributed through the npm registry, with a companion container package listed on GitHub Packages.",
    year: "2026",
    status: "In Development",
    technologies: ["npm", "Node.js", "GitHub Packages"],
    filters: ["Packages"],
    link: "https://www.npmjs.com/package/toolnest-kit",
    githubLink: "https://github.com/-/selimstone/packages/container/package/toolnest-kit",
    primaryLinkLabel: "NPM PACKAGE",
    secondaryLinkLabel: "GITHUB PACKAGES",
    symbol: "TN",
    visual: "toolnest",
  },
  {
    number: "11",
    name: "HushSift",
    category: "Security / Developer Tools",
    description:
      "A local-first Python CLI that scans project files and Git history for credential-like values, with a Rich terminal interface and JSON, HTML, and SARIF reports.",
    year: "2027",
    status: "Ready",
    technologies: ["Python", "Typer", "Rich", "Git", "pytest"],
    filters: ["Open Source"],
    link: "https://github.com/selimstone/hushsift",
    symbol: "HS",
    visual: "hushsift",
  },
];

const filters = ["All", "Web", "AI", "Open Source", "Packages"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.filters.includes(activeFilter)
        );


  const renderProjectCard = (project: (typeof projects)[number]) => (
            <article
              key={project.number}
              className={`project-card-v3 ${project.visual}`}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-visual-v3"
                aria-label={`${project.name} projesini aç`}
              >
                <div className="project-visual-top">
                  <span>PROJECT / {project.number}</span>
                  <span>↗</span>
                </div>

                <div className={`project-artwork ${project.visual}`}>
                  <span>{project.symbol}</span>
                </div>

                <div className="project-visual-bottom">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
              </a>

              <div className="project-details-v3">
                <div className="project-title-row">
                  <div>
                    <span className="project-number-v3">
                      {project.number} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <h3>{project.name}</h3>
                  </div>

                  <span
                    className={`project-status-v3 ${
                      project.status === "Live"
                        ? "live"
                        : project.status === "Maintained"
                        ? "maintained"
                        : project.status === "Ready"
                        ? "ready"
                        : "development"
                    }`}
                  >
                    <i />
                    {project.status}
                  </span>
                </div>

                <p>{project.description}</p>

                <div className="project-technologies-v3">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-open-link"
                  >
                    {"primaryLinkLabel" in project && project.primaryLinkLabel
                      ? project.primaryLinkLabel
                      : "githubLink" in project && project.githubLink
                      ? "LIVE DEMO"
                      : "EXPLORE PROJECT"}
                    <span>↗</span>
                  </a>

                  {"githubLink" in project && project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-open-link"
                    >
                      {"secondaryLinkLabel" in project && project.secondaryLinkLabel
                        ? project.secondaryLinkLabel
                        : "GITHUB"} <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>

  );

  return (
    <main className="portfolio projects-redesign">
      <div className="background-grid" />
      <div className="background-glow" />

      <SiteHeader />

      <section className="projects-hero-v3">
        <div className="projects-hero-topline">
          <span>PORTFOLIO / 2027</span>
        </div>

        <div className="projects-hero-main">
          <div>
            <p className="projects-eyebrow-v3">
              A COLLECTION OF MY WORK
            </p>

            <h1>
              Things I&apos;ve
              <br />
              <span>built.</span>
            </h1>
          </div>

          <div className="projects-hero-description">
            <p>
              Fikirleri çalışan dijital ürünlere dönüştürüyorum.
              İşte üzerinde çalıştığım, geliştirdiğim ve hayata
              geçirdiğim projeler.
            </p>

            <div className="projects-hero-stats">
              <div>
                <strong>{String(projects.length).padStart(2, "0")}</strong>
                <span>PROJECTS</span>
              </div>
              <div>
                <strong>2027</strong>
                <span>ACTIVE YEAR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-showcase-v3">
        <div className="projects-section-top">
          <div>
            <span className="projects-section-label">
              01 — THE COLLECTION
            </span>
            <h2>
              Selected projects<span>.</span>
            </h2>
          </div>

          <span className="projects-result-count">
            {String(visibleProjects.length).padStart(2, "0")} RESULTS
          </span>
        </div>

        <div className="projects-filter-v3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={activeFilter === filter ? "active" : ""}
            >
              {filter}
              {activeFilter === filter && <i />}
            </button>
          ))}
        </div>

        <div className="projects-timeline-v3">
          <section className="projects-year-section">
            <div className="projects-year-heading">
              <div>
                <span className="projects-year-kicker">CURRENT YEAR</span>
                <h3>2027<span>.</span></h3>
              </div>
              <span className="projects-year-count">
                {String(visibleProjects.filter((project) => project.year === "2027").length).padStart(2, "0")} PROJECTS
              </span>
            </div>
            <div className="projects-grid-v3">
              {visibleProjects
                .filter((project) => project.year === "2027")
                .map(renderProjectCard)}
            </div>
          </section>

          <section className="projects-year-section">
            <div className="projects-year-heading">
              <div>
                <span className="projects-year-kicker">PREVIOUS YEAR</span>
                <h3>2026<span>.</span></h3>
              </div>
              <span className="projects-year-count">
                {String(visibleProjects.filter((project) => project.year === "2026").length).padStart(2, "0")} PROJECTS
              </span>
            </div>
            <div className="projects-grid-v3">
              {visibleProjects
                .filter((project) => project.year === "2026")
                .map(renderProjectCard)}
            </div>
          </section>
        </div>
      </section>

      <footer className="footer-v3">
        <Link href="/" className="footer-logo-v3">
          SELIM<span>.</span>
        </Link>

        <span>© 2027 ALL RIGHTS RESERVED</span>

        <div>
          <a
            href="https://github.com/selimstone"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
        </div>
      </footer>
    </main>
  );
}
