// Projects.tsx
// Portfolio Projects section — filterable card grid
// Brand colors: #170b48 (deep indigo), #7c6ff7 (accent purple)

import { useState } from "react";
import "./Projects.css";

// ─── Types ───────────────────────────────────────────────────────────────────

// Each project card has these fields
interface Project {
  id: number;
  name: string;
  tagline: string;
  description: string;
  tags: string[]; // used for filtering
  stack: string[]; // shown as pills on the card
  status: "live" | "in-dev" | "coming-soon";
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  icon: string; // emoji icon for the card
  iconBg: string; // background color for the icon circle
}

// ─── Data ────────────────────────────────────────────────────────────────────

// Add or edit your projects here — each object becomes one card
const PROJECTS: Project[] = [
  {
    id: 1,
    name: "SkillQuest",
    tagline: "AI-driven learning platform",
    description:
      "Gamified educational platform with points, leaderboards, and rewards — built to make learning addictive for students and self-learners.",
    tags: ["react", "typescript", "ai", "fullstack"],
    stack: ["React", "TypeScript", "Vite", "Vercel"],
    status: "in-dev",
    featured: true,
    liveUrl: "https://your-skillquest-url.vercel.app",
    githubUrl: "https://github.com/Ayokunle-oj/skillQuset",
    icon: "🎓",
    iconBg: "rgba(124,111,247,0.18)",
  },
  {
    id: 2,
    name: "Fimba",
    tagline: "Student marketplace",
    description:
      "Companion marketplace to SkillQuest where students buy, sell, and redeem points — launching with an official bookstore as the anchor.",
    tags: ["react", "typescript", "fullstack"],
    stack: ["React", "TypeScript", "Node.js"],
    status: "coming-soon",
    featured: true,
    githubUrl: "https://github.com/Ayokunle-oj",
    icon: "🛒",
    iconBg: "rgba(29,158,117,0.15)",
  },
  {
    id: 3,
    name: "Memoria",
    tagline: "Private photo & video gallery",
    description:
      "Zero-cost personal gallery app powered by Google OAuth and Drive as storage — built as a personal gift project.",
    tags: ["react", "typescript"],
    stack: ["React", "TypeScript", "Google OAuth", "Vercel"],
    status: "in-dev",
    githubUrl: "https://github.com/Ayokunle-oj",
    icon: "📸",
    iconBg: "rgba(250,199,117,0.15)",
  },
  {
    id: 4,
    name: "CareSync",
    tagline: "Smart clinic management, simplified",
    description:
      "An intelligent healthcare management platform designed for modern clinics—featuring seamless appointment scheduling, secure patient records, and streamlined billing, all in one unified system.",
    tags: ["react", "typescript", "healthTech"],
    stack: ["React", "TypeScript", "Google OAuth", "Vercel"],
    status: "in-dev",
    githubUrl: "https://github.com/Ayokunle-oj",
    icon: "💊",
    iconBg: "rgba(0,122,255,0.12)",
  },
];

// ─── Filter options shown in the bar ─────────────────────────────────────────
const FILTERS = [
  { label: "All", value: "all" },
  { label: "React", value: "react" },
  { label: "TypeScript", value: "typescript" },
  { label: "Full Stack", value: "fullstack" },
  { label: "AI", value: "ai" },
];

// ─── Status config — label + CSS class per status ────────────────────────────
const STATUS_CONFIG = {
  live: { label: "Live", className: "status-live" },
  "in-dev": { label: "In Dev", className: "status-dev" },
  "coming-soon": { label: "Coming Soon", className: "status-concept" },
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function Projects() {
  // Track which filter button is active; default is "all"
  const [activeFilter, setActiveFilter] = useState<string>("all");

  // Filter the project list based on the active filter
  const visibleProjects = PROJECTS.filter((project) => {
    if (activeFilter === "all") return true;
    return project.tags.includes(activeFilter);
  });

  return (
    <section className="projects-section" id="projects">
      {/* ── Section header ─────────────────────────────── */}
      <div className="projects-header">
        <p className="projects-label">Portfolio</p>
        <h2 className="projects-heading">Things I've built</h2>
        <p className="projects-subheading">
          Products, tools, and experiments — from idea to shipped.
        </p>
      </div>

      {/* ── Filter bar ─────────────────────────────────── */}
      <div className="projects-filters">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            className={`filter-btn ${activeFilter === filter.value ? "filter-btn--active" : ""}`}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* ── Project cards grid ─────────────────────────── */}
      {visibleProjects.length > 0 ? (
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        // Empty state shown when filter has no matches
        <div className="projects-empty">
          <p>No projects match this filter yet.</p>
        </div>
      )}
    </section>
  );
}

// ─── ProjectCard sub-component ───────────────────────────────────────────────

function ProjectCard({ project }: { project: Project }) {
  const status = STATUS_CONFIG[project.status];

  return (
    <article
      className={`project-card ${project.featured ? "project-card--featured" : ""}`}
    >
      {/* Featured ribbon — only shown if project.featured is true */}
      {project.featured && <span className="featured-badge">Featured</span>}

      {/* ── Card top row: icon + status badge ──────────── */}
      <div className="card-top">
        <div className="card-icon" style={{ background: project.iconBg }}>
          <span className="card-icon-emoji">{project.icon}</span>
        </div>
        <span className={`card-status ${status.className}`}>
          {status.label}
        </span>
      </div>

      {/* ── Project name + tagline ──────────────────────── */}
      <div className="card-title-group">
        <h3 className="card-name">{project.name}</h3>
        <p className="card-tagline">{project.tagline}</p>
      </div>

      {/* ── Short description ───────────────────────────── */}
      <p className="card-description">{project.description}</p>

      {/* ── Tech stack pills ────────────────────────────── */}
      <div className="card-stack">
        {project.stack.map((tech) => (
          <span key={tech} className="stack-tag">
            {tech}
          </span>
        ))}
      </div>

      {/* ── Action buttons (Live + GitHub) ──────────────── */}
      {/* mt-auto pushes the buttons to the bottom of the card */}
      <div className="card-links">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link card-link--live"
          >
            Live ↗
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link card-link--github"
          >
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}
