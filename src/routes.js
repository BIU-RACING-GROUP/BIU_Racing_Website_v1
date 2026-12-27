export const PAGES = ["home", "about", "team", "sponsors", "media", "updates", "contact", "he"];

export function pageHref(page) {
  return page === "home" ? "/" : `/${page}/`;
}

// "/team/" -> "team", "/" -> "home", anything else -> null
export function pageFromPath(path) {
  const name = path.replace(/^\/|\/$/g, "") || "home";
  return PAGES.includes(name) ? name : null;
}

// The site used to have addresses like "/#/team" and "/#/about/formula-student"
// (and "/#team" before that). Returns the new address, or null.
export function legacyHref(path, hash) {
  if (path !== "/") return null;
  const [raw, section] = hash.replace(/^#\/?/, "").split(/[/?]/);
  const page = raw === "contact-section" ? "contact" : raw;
  if (!PAGES.includes(page)) return null;
  return pageHref(page) + (section ? `#${section}` : "");
}
