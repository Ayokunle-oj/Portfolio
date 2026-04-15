import { useEffect, useRef, useState } from "react";
import "./About.css";

// ── Typewriter hook ───────────────────────────────────────────────
function useTypewriter(
  text: string,
  speed: number = 80,
  startDelay: number = 400,
) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let index = 0;
    setDisplayed("");
    setDone(false);

    timeout = setTimeout(() => {
      const interval = setInterval(() => {
        index++;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

// ── Scroll-reveal hook ────────────────────────────────────────────
function useScrollReveal(threshold: number = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ── Tech stack data ───────────────────────────────────────────────
const STACK = [
  "React",
  "TypeScript",
  "JavaScript",
  "HTML & CSS",
  "Node.js",
  "Python",
  "Vite",
  "Git & GitHub",
];

// ── Stats data ────────────────────────────────────────────────────
const STATS = [
  { num: "3+", label: "Years building" },
  { num: "10+", label: "Projects shipped" },
  { num: "2", label: "Products in dev" },
];

// ── Component ─────────────────────────────────────────────────────
export default function About() {
  const { ref: sectionRef, visible: sectionVisible } = useScrollReveal(0.1);
  const { ref: photoRef, visible: photoVisible } = useScrollReveal(0.2);
  const { ref: contentRef, visible: contentVisible } = useScrollReveal(0.15);
  const { displayed: typedName, done: typeDone } = useTypewriter(
    "Ayokunle.",
    75,
    600,
  );

  // GitHub & LinkedIn — swap in your real URLs
  const GITHUB_URL = "https://github.com/Ayokunle-oj";
  const LINKEDIN_URL = "https://linkedin.com/in/your-handle"; // TODO: replace

  return (
    <section
      ref={sectionRef}
      className={`about-section ${sectionVisible ? "about-section--visible" : ""}`}
      id="about"
    >
      {/* Background texture dots */}
      <div className="about-bg-dots" aria-hidden="true" />

      <div className="about-container">
        {/* ── LEFT: Photo column ── */}
        <div
          ref={photoRef}
          className={`about-photo-col ${photoVisible ? "about-photo-col--visible" : ""}`}
        >
          {/* Photo frame */}
          <div className="about-photo-frame">
            {/*
              SWAP THIS: Replace the div below with:
              <img src="/your-photo.jpg" alt="Ojo David Ayokunle" className="about-photo-img" />
            */}
            <div className="about-photo-placeholder">
              <svg
                viewBox="0 0 24 24"
                className="about-photo-icon"
                aria-hidden="true"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
              <span className="about-photo-hint">Your photo here</span>
            </div>

            {/* Floating corner label */}
            <span className="about-photo-corner">Web Developer · Nigeria</span>

            {/* Decorative amber border accent */}
            <span className="about-photo-accent" aria-hidden="true" />
          </div>

          {/* Availability badge */}
          <div className="about-badge">
            <span className="about-badge-dot" />
            <span className="about-badge-text">Available for hire</span>
          </div>

          {/* CTA buttons */}
          <div className="about-cta-row">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn about-btn--primary"
            >
              GitHub
              <svg
                viewBox="0 0 16 16"
                className="about-btn-icon"
                aria-hidden="true"
              >
                <path d="M3 3h4v1.5H4.5v7h7V10H13v4H3z" />
                <path d="M8.5 3H13v4.5h-1.5V5.56L7.03 10.03l-1.06-1.06L10.44 4.5H8.5z" />
              </svg>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn about-btn--secondary"
            >
              LinkedIn
              <svg
                viewBox="0 0 16 16"
                className="about-btn-icon"
                aria-hidden="true"
              >
                <path d="M3 3h4v1.5H4.5v7h7V10H13v4H3z" />
                <path d="M8.5 3H13v4.5h-1.5V5.56L7.03 10.03l-1.06-1.06L10.44 4.5H8.5z" />
              </svg>
            </a>
          </div>
        </div>

        {/* ── RIGHT: Content column ── */}
        <div
          ref={contentRef}
          className={`about-content-col ${contentVisible ? "about-content-col--visible" : ""}`}
        >
          {/* Eyebrow */}
          <span className="about-eyebrow">About me</span>

          {/* Name with typewriter */}
          <h2 className="about-name">
            <span className="about-name-light">Ojo David </span>
            <span className="about-name-accent">
              {typedName}
              {!typeDone && (
                <span className="about-cursor" aria-hidden="true">
                  |
                </span>
              )}
            </span>
          </h2>

          {/* Role pill */}
          <span className="about-role">Web Developer</span>

          {/* Bio */}
          <p className="about-bio">
            I build{" "}
            <strong>fast, accessible, and well-crafted web products</strong> —
            from polished UIs to full-stack systems. With over 3 years of
            hands-on experience, I've shipped production-ready work using React,
            TypeScript, and Node.js. Right now I'm building{" "}
            <strong>SkillQuest</strong>, an AI-powered learning platform, and{" "}
            <strong>Fimba</strong>, a student marketplace — both products I
            conceived, designed, and am developing solo. I write clean code,
            care deeply about user experience, and thrive in teams that take
            their craft seriously.
          </p>

          {/* Divider */}
          <div className="about-divider" />

          {/* Stats */}
          <div className="about-stats">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="about-stat"
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                <span className="about-stat-num">{s.num}</span>
                <span className="about-stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="about-divider" />

          {/* Tech stack */}
          <div className="about-stack">
            <span className="about-stack-label">Stack</span>
            <div className="about-stack-tags">
              {STACK.map((tech, i) => (
                <span
                  key={tech}
                  className="about-tag"
                  style={{ animationDelay: `${0.4 + i * 0.07}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
