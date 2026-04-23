import { useState, useEffect } from "react";
import "./Hero.css";

// ─── Replace this path with your actual photo ────────────────────────────────
// Example: import heroPhoto from "../assets/your-photo.jpg";
// import heroPhoto from "./assets/hero-photo.jpg"; // 👈 update this path

// ─── Lines that get typed out one by one ─────────────────────────────────────
const CODE_LINES = [
  { type: "comment", text: "// hello, world. i'm —" },
  { type: "blank", text: "" },
  { type: "keyword", text: "const developer = {" },
  { type: "property", text: '  role:    "Frontend Developer",' },
  {
    type: "property",
    text: '  stack:   ["React", "TypeScript", "Vite","Git", "GitHub"],',
  },
  { type: "property", text: '  passion: "Building real products",' },
  { type: "keyword", text: "};" },
  { type: "blank", text: "" },
  { type: "comment", text: "// open to work. let's build something." },
];

// ─── Typing speed (ms per character) ─────────────────────────────────────────
const CHAR_SPEED = 30;
// ─── Pause between lines (ms) ────────────────────────────────────────────────
const LINE_PAUSE = 100;

export default function Hero() {
  // Index of the line currently being typed
  const [currentLine, setCurrentLine] = useState(0);
  // Characters revealed so far on the current line
  const [currentText, setCurrentText] = useState("");
  // Lines that have been fully typed
  const [completedLines, setCompletedLines] = useState<typeof CODE_LINES>([]);
  // True once all lines are done — triggers name + CTA fade-in
  const [done, setDone] = useState(false);

  // ── Typewriter engine ────────────────────────────────────────────────────
  useEffect(() => {
    // All lines done
    if (currentLine >= CODE_LINES.length) {
      const t = setTimeout(() => setDone(true), 350);
      return () => clearTimeout(t);
    }

    const line = CODE_LINES[currentLine];

    // Blank line — just push it and move on after a short pause
    if (line.type === "blank") {
      const t = setTimeout(() => {
        setCompletedLines((prev) => [...prev, line]);
        setCurrentLine((n) => n + 1);
        setCurrentText("");
      }, LINE_PAUSE);
      return () => clearTimeout(t);
    }

    // Current line fully revealed — pause then advance
    if (currentText.length === line.text.length) {
      const t = setTimeout(() => {
        setCompletedLines((prev) => [...prev, line]);
        setCurrentLine((n) => n + 1);
        setCurrentText("");
      }, LINE_PAUSE);
      return () => clearTimeout(t);
    }

    // Reveal one more character
    const t = setTimeout(() => {
      setCurrentText(line.text.slice(0, currentText.length + 1));
    }, CHAR_SPEED);

    return () => clearTimeout(t);
  }, [currentLine, currentText]);

  // ── Smooth scroll handler ────────────────────────────────────────────────
  const handleCTA = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  // ────────────────────────────────────────────────────────────────────────
  return (
    <section className="hero" id="home">
      <div className="hero__inner">
        {/* ════════════════════════════════════════════════
            LEFT COLUMN — typed code + big name + CTA
        ════════════════════════════════════════════════ */}
        <div className="hero__left">
          {/* Code typing area */}
          <div className="hero__code-block">
            {/* Already-completed lines */}
            {completedLines.map((line, i) => (
              <div key={i} className="hero__line">
                {line.type === "blank" ? (
                  /* Empty line for visual spacing */
                  <span className="hero__line-blank">&nbsp;</span>
                ) : (
                  <span className={`hero__token hero__token--${line.type}`}>
                    {line.text}
                  </span>
                )}
              </div>
            ))}

            {/* Line currently being typed — shows blinking cursor */}
            {currentLine < CODE_LINES.length && (
              <div className="hero__line">
                <span
                  className={`hero__token hero__token--${CODE_LINES[currentLine].type}`}
                >
                  {currentText}
                </span>
                <span className="hero__cursor" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Big name fades in after typing is done */}
          <h1 className={`hero__name ${done ? "hero__name--visible" : ""}`}>
            Ayokunle
            <span className="hero__name-dot">.</span>
          </h1>

          {/* CTA button fades in with the name */}
          <a
            href="#projects"
            className={`hero__cta ${done ? "hero__cta--visible" : ""}`}
            onClick={handleCTA}
            aria-label="View my work"
          >
            <span className="hero__cta-symbol">$</span>&nbsp;view_my_work
          </a>
        </div>

        {/* ════════════════════════════════════════════════
            RIGHT COLUMN — circular profile photo
            Fades in alongside the name
        ════════════════════════════════════════════════ */}
        <div className={`hero__right ${done ? "hero__right--visible" : ""}`}>
          <div className="hero__photo-wrap">
            {/* Spinning decorative dashed ring */}
            <div className="hero__photo-ring" aria-hidden="true" />

            {/* Profile picture */}
            <img
              // src={heroPhoto}
              alt="Ayokunle — Frontend Developer"
              className="hero__photo"
            />

            {/* Small "available" status badge */}
            <div className="hero__badge">
              <span className="hero__badge-dot" />
              open to work
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
