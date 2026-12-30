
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
      "A self-hosted deployment control plane connecting a React dashboard, Go API, PostgreSQL and lightweight Go Agents to build, run and health-check Docker deployments on machines you control.",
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
      "A Python-based personal desktop assistant featuring voice interaction, natural-language commands, and desktop automation, designed to bring everyday tasks into a single voice-driven workflow.",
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
      "İnşaat ve yapı malzemeleri işletmesi için geliştirilen modern web sitesi. Ürün yönetimi, kategori sistemi ve yönetim paneliyle gerçek bir işletme çözümü.",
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
      "A GitHub repository intelligence platform that analyzes codebases and visualizes software architecture, dependencies, and code quality. Supports JavaScript, TypeScript, Python, Java, and Go.",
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
    "A dynamic SVG card system that displays the currently playing Spotify track in real time, with customizable layouts, visual styles, and theme options for profiles, READMEs, and personal websites.",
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
      "A personal profile card powered by the Lanyard API, displaying live Discord presence, online status, game activity, and currently playing Spotify information in one compact interface.",
    year: "2026",
    status: "In Development",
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
      "A Rust-based peer-to-peer synchronization engine built around authenticated QUIC connections, LAN peer discovery and SQLite-backed operation logs. Designed for reliable synchronization between devices.",
    year: "2026",
    status: "Maintained",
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
      "A read-only Go CLI for inspecting running processes, process trees, and TCP/UDP connections on Windows and Linux. Uses native Collector services with local IPC, and includes SHA-256 file hashing plus process and network snapshots.",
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
      "A self-hosted encrypted file-sharing starter. Files are encrypted in the browser with AES-GCM, uploaded as ciphertext in authenticated chunks, and decrypted on the recipient's device. Each installation uses its own Supabase project.",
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
];

const filters = ["All", "Web", "AI", "Open Source"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.filters.includes(activeFilter)
        );

  return (
    <main className="portfolio projects-redesign">
      <div className="background-grid" />
      <div className="background-glow" />

      <SiteHeader />

      <section className="projects-hero-v3">
        <div className="projects-hero-topline">
          <span>PORTFOLIO / 2026</span>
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
                <strong>2026</strong>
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

        <div className="projects-grid-v3">
          {visibleProjects.map((project) => (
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
                    {"githubLink" in project && project.githubLink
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
                      GITHUB <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer-v3">
        <Link href="/" className="footer-logo-v3">
          SELIM<span>.</span>
        </Link>

        <span>© 2026 ALL RIGHTS RESERVED</span>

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
