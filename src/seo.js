// Page titles, descriptions and structured data. scripts/prerender.mjs writes
// them into each page's HTML at build time; router.js keeps the tab title in
// sync while browsing.
import { FACEBOOK_URL, INSTAGRAM_URL, LINKEDIN_URL, TEAM_EMAIL } from "./data/links.js";
import { PAGES, pageHref } from "./routes.js";

export const SITE = "https://biuracing.live";

// "lang" is only set where it is not English
export const meta = {
  home: {
    title: "BIU Racing | Bar-Ilan Formula Student Electric Team",
    description:
      "BIU Racing is Bar-Ilan University's Formula Student team: 65 students building an electric race car from scratch for Formula SAE Italy 2027.",
  },
  about: {
    title: "What Is Formula Student? About BIU Racing, Bar-Ilan",
    description:
      "How the Formula Student competition works, what happens at FSAE Italy, and how Bar-Ilan University students are building an electric race car for 2027.",
  },
  team: {
    title: "Join Our Student Racing Team | BIU Racing, Bar-Ilan",
    description:
      "Meet Bar-Ilan's Formula Student team and its mechanical, electrical, embedded, business and product departments. Students from every degree can apply.",
  },
  sponsors: {
    title: "Sponsor a Formula Student Team in Israel | BIU Racing",
    description:
      "Put your product in a real electric race car. See the partner tiers for sponsoring BIU Racing, Bar-Ilan University's Formula Student team.",
  },
  media: {
    title: "Photos of Our Student Race Car Project | BIU Racing",
    description:
      "Photos from Bar-Ilan's Formula Student team: workshops, lectures, sponsor visits and the electric race car build in progress.",
  },
  updates: {
    title: "News and Build Updates | BIU Racing Formula Student",
    description:
      "The latest from BIU Racing on the road to Formula SAE Italy 2027: design milestones, team news, events and partnerships.",
  },
  contact: {
    title: "Contact BIU Racing | Bar-Ilan Formula Student Team",
    description:
      "Get in touch with BIU Racing at Bar-Ilan University, Ramat Gan, about sponsorship, joining the team or anything else.",
  },
  // not linked from the site and kept out of Google and the sitemap for now;
  // to bring it back, remove "hidden" and link to pageHref("he")
  he: {
    hidden: true,
    lang: "he",
    title: "פורמולה סטודנט בר אילן | נבחרת המרוצים BIU Racing",
    description:
      "נבחרת הפורמולה סטודנט של אוניברסיטת בר אילן בונה רכב מרוץ חשמלי לתחרות באיטליה ב-2027. מה זה פורמולה סטודנט, מי אנחנו ואיך מצטרפים.",
  },
};

const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#team`,
  name: "BIU Racing",
  alternateName: [
    "BIU-Racing",
    "Bar-Ilan Racing",
    "Bar-Ilan Formula Student",
    "נבחרת פורמולה בר אילן",
  ],
  url: `${SITE}/`,
  logo: `${SITE}/assets/logo-icon.png`,
  image: `${SITE}/assets/share.jpg`,
  description: meta.home.description,
  email: TEAM_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Max and Anna Webb St.",
    addressLocality: "Ramat Gan",
    addressCountry: "IL",
  },
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "Bar-Ilan University",
    url: "https://www.biu.ac.il/",
  },
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL, LINKEDIN_URL],
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function headTags(page) {
  const { title, description, lang, hidden } = meta[page];
  const url = SITE + pageHref(page);
  const graph = [
    organization,
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "BIU Racing",
      url: `${SITE}/`,
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#team` },
    },
  ];
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="BIU Racing" />`,
    `<meta property="og:locale" content="${lang === "he" ? "he_IL" : "en_US"}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/assets/share.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Green BIU-Racing formula car on track" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`,
  ];
  if (hidden) tags.push(`<meta name="robots" content="noindex" />`);
  if (page === "home") tags.push(`<link rel="preload" as="image" href="/assets/hero-car.jpg" />`);
  return tags.join("\n    ");
}

export function sitemap() {
  const urls = PAGES.filter((p) => !meta[p].hidden).map((p) => `  <url><loc>${SITE}${pageHref(p)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
