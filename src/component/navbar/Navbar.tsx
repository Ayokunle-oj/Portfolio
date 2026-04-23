import { useState, useEffect } from "react";
import "./Navbar.css";

// ─── Nav links — each "href" matches a section id on the page ───────────────
const NAV_LINKS = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
];

export default function Navbar() {
  // Controls whether the mobile menu is open or closed
  const [menuOpen, setMenuOpen] = useState(false);

  // Adds a subtle background when user scrolls down
  const [scrolled, setScrolled] = useState(false);

  // ── Listen for scroll to toggle the "scrolled" style ──────────────────────
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Smooth scroll to a section and close mobile menu ──────────────────────
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <nav className="navbar__inner">

        {/* ── Logo / Brand name ─────────────────────────────────────────── */}
        <a
          href="#"
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          {/* The green angle bracket is a techy coding touch */}
          <span className="navbar__logo-bracket">&lt;</span>
          Ayokunle
          <span className="navbar__logo-bracket"> /&gt;</span>
        </a>

        {/* ── Desktop nav links ─────────────────────────────────────────── */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {/* Small index number before each link — techy feel */}
                <span className="navbar__link-index">
                  {String(NAV_LINKS.indexOf(link) + 1).padStart(2, "0")}.
                </span>
                {link.label}
              </a>
            </li>
          ))}

          {/* Hire Me CTA button */}
          <li>
            <a href="#contact" className="navbar__cta" onClick={(e) => handleNavClick(e, "#contact")}>
              Hire me
            </a>
          </li>
        </ul>

        {/* ── Hamburger button (mobile only) ────────────────────────────── */}
        <button
          className={`navbar__hamburger ${menuOpen ? "navbar__hamburger--open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {/* Three lines that animate into an X when open */}
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </nav>

      {/* ── Mobile dropdown menu ──────────────────────────────────────────── */}
      <div className={`navbar__mobile-menu ${menuOpen ? "navbar__mobile-menu--open" : ""}`}>
        <ul className="navbar__mobile-links">
          {NAV_LINKS.map((link, i) => (
            <li key={link.href} style={{ animationDelay: `${i * 60}ms` }}>
              <a
                href={link.href}
                className="navbar__mobile-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                <span className="navbar__link-index">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                {link.label}
              </a>
            </li>
          ))}
          <li style={{ animationDelay: `${NAV_LINKS.length * 60}ms` }}>
            <a
              href="#contact"
              className="navbar__cta navbar__cta--mobile"
              onClick={(e) => handleNavClick(e, "#contact")}
            >
              Hire me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
