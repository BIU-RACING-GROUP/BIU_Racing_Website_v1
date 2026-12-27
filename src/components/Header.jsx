import { useState } from "react";
import { JOIN_FORM_URL } from "../data/links.js";
import { pageHref } from "../router.js";


const leftLinks = [
  { page: "home", label: "Home" },
  { page: "about", label: "About Us" },
  { page: "team", label: "The Team" },
  { page: "sponsors", label: "Sponsors" },
];
const rightLinks = [
  { page: "media", label: "Media" },
  { page: "updates", label: "Updates" },
  { page: "contact", label: "Contact" },
];
const drawerLinks = [...leftLinks, ...rightLinks];

export default function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function navLink(l) {
    const active = l.page === page;
    return (
      <a
        key={l.page}
        href={pageHref(l.page)}
        className={active ? "active" : undefined}
        aria-current={active ? "page" : undefined}
        onClick={closeMenu}
      >
        {l.label}
      </a>
    );
  }

  return (
    <>
      <header>
        <nav>
          <div className="nav-side">{leftLinks.map(navLink)}</div>

          <a href={pageHref("home")} className="nav-logo-badge" aria-label="BIU-Racing home">
            <img src="/assets/logo-icon.png" alt="BIU-Racing logo" />
          </a>

          <div className="nav-side" style={{ justifyContent: "flex-end" }}>
            {rightLinks.map(navLink)}
            <a
              href={JOIN_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hero-primary nav-cta"
            >
              Join Us
            </a>
          </div>

          <button
            className="nav-burger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>

      {/* rendered outside <header> so position:fixed resolves against the
          viewport, not header's own box (header's backdrop-filter would
          otherwise become the containing block and collapse the drawer's
          height to its content) */}
      <div className={`nav-drawer${menuOpen ? " open" : ""}`}>
        <button
          className="nav-drawer-close"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          ✕
        </button>
        {drawerLinks.map(navLink)}
        <a
          href={JOIN_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          Join Us
        </a>
      </div>
      <div
        className={`nav-drawer-backdrop${menuOpen ? " open" : ""}`}
        onClick={closeMenu}
      ></div>
    </>
  );
}
