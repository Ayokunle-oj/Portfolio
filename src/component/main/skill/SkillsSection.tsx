// ================================================
// SkillsSection.tsx  —  Ayokunle's Portfolio
// Clean editorial layout. No emoji, no bars,
// no floating particles. Just good typography
// and intentional motion.
// ================================================

import { useState, useEffect } from "react";
import "./SkillsSection.css";

// ── Types ────────────────────────────────────────
interface Skill {
  name: string;
  tag: "expert" | "proficient" | "learning";
  meta: string; // short context shown on the right e.g. "4 yrs"
  category: string;
}

// ── Data ─────────────────────────────────────────
// Change anything here — the UI rebuilds itself.
const SKILLS: Skill[] = [
  // Frontend
  { name: "React", tag: "expert", meta: "4 yrs", category: "Frontend" },
  { name: "TypeScript", tag: "expert", meta: "3 yrs", category: "Frontend" },
  { name: "JavaScript", tag: "expert", meta: "4 yrs", category: "Frontend" },
  { name: "HTML & CSS", tag: "expert", meta: "4 yrs", category: "Frontend" },
  // Backend
  { name: "Node.js", tag: "learning", meta: "active", category: "Backend" },
  { name: "Python", tag: "proficient", meta: "2 yrs", category: "Backend" },
  { name: "REST APIs", tag: "proficient", meta: "2 yrs", category: "Backend" },
  { name: "SQL", tag: "proficient", meta: "1.5 yrs", category: "Backend" },
  // Data
  { name: "Data Eng", tag: "learning", meta: "active", category: "Data" },
  { name: "Pandas", tag: "learning", meta: "active", category: "Data" },
  { name: "ETL Pipelines", tag: "learning", meta: "active", category: "Data" },
  // Tools
  { name: "Git & GitHub", tag: "expert", meta: "4 yrs", category: "Tools" },
  { name: "VS Code", tag: "expert", meta: "daily", category: "Tools" },
  { name: "Figma", tag: "proficient", meta: "2 yrs", category: "Tools" },
];

const CATEGORIES = [
  "All",
  ...Array.from(new Set(SKILLS.map((s) => s.category))),
];

const ROLES = ["Frontend Dev", "Team Leader", "Backend Learner", "Data Eng"];

// ── Component ────────────────────────────────────
export default function SkillsSection() {
  const [active, setActive] = useState("All");

  // Filter list — recomputed whenever active tab changes
  const list = SKILLS.filter((s) => active === "All" || s.category === active);

  // Force re-mount of list items on tab change so animations replay.
  // We do this by giving the list a key tied to the active category.
  const [listKey, setListKey] = useState(0);

  useEffect(() => {
    // Bump key to remount children → CSS animation fires again
    setListKey((k) => k + 1);
  }, [active]);

  return (
    <section className="sk" aria-label="Skills">
      <div className="sk__inner">
        {/* ── Masthead ── */}
        <div className="sk__head">
          <div>
            <span className="sk__label">Stack &amp; Craft</span>
            <h2 className="sk__h1">
              What I<br />
              <em>actually</em> know.
            </h2>
          </div>
          {/* Live item count */}
          <span className="sk__counter">
            {String(list.length).padStart(2, "0")} skills
          </span>
        </div>

        {/* ── Two-column body ── */}
        <div className="sk__body">
          {/* Left: category nav */}
          <nav className="sk__nav" aria-label="Skill categories">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? SKILLS.length
                  : SKILLS.filter((s) => s.category === cat).length;

              return (
                <button
                  key={cat}
                  className={`sk__nav-item ${active === cat ? "is-active" : ""}`}
                  onClick={() => setActive(cat)}
                  aria-pressed={active === cat}
                >
                  <span className="sk__nav-tick" aria-hidden="true" />
                  <span className="sk__nav-name">{cat}</span>
                  <span className="sk__nav-count">
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: skill rows */}
          <ul className="sk__list" key={listKey} aria-live="polite">
            {list.map((skill, i) => (
              <SkillRow key={skill.name} skill={skill} index={i} />
            ))}
          </ul>
        </div>

        {/* ── Footer ── */}
        <footer className="sk__footer">
          <div className="sk__footer-left">
            <strong>Ayokunle</strong> · Frontend Dev, 4 yrs experience
            <br />
            Team leader · West Africa · Open to opportunities
          </div>
          <div className="sk__chips">
            {ROLES.map((r) => (
              <span key={r} className="sk__chip">
                {r}
              </span>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}

// ── Skill Row ─────────────────────────────────────
// Extracted to keep JSX readable
function SkillRow({ skill, index }: { skill: Skill; index: number }) {
  return (
    <li
      className="sk__item"
      style={{
        // Stagger: each row animates in slightly after the one above it
        animationDelay: `${0.05 + index * 0.06}s`,
      }}
    >
      {/* Left: row index */}
      <span className="sk__num" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Centre: name + level tag */}
      <div className="sk__info">
        <span className="sk__name">{skill.name}</span>
        <span className={`sk__tag sk__tag--${skill.tag}`}>{skill.tag}</span>
      </div>

      {/* Right: time / context */}
      <span className="sk__meta">{skill.meta}</span>
    </li>
  );
}
