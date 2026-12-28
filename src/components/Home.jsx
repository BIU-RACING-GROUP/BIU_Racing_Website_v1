import Hero from "./Hero.jsx";
import { captain, departments } from "../data/departments.jsx";
import { JOIN_FORM_URL } from "../data/links.js";
import { mediaItems } from "../data/media.js";
import { useLinkedInPosts } from "../hooks/useLinkedInPosts.js";
import { pageHref } from "../router.js";
import Label from "./Label.jsx";
import LinkButton from "./LinkButton.jsx";
import { SpinText } from "./SpinBadge.jsx";

const stats = [
  { n: "1st", l: "FS team at BIU" },
  { n: "70", l: "Students" },
  { n: "5", l: "Departments" },
  { n: "2027", l: "Race year" },
];

// Repeated enough to overflow wide screens; the track holds two copies so it loops.
const TICKER_TEXT = "The road to FSAE Italy 2027";
const TICKER_REPEATS = 20;

const tiers = [
  { key: "platinum", name: "Platinum", label: "Lead Technical Partner" },
  { key: "gold", name: "Gold", label: "Component Partner" },
  { key: "silver", name: "Silver", label: "Supporting Partner" },
  { key: "bronze", name: "Bronze", label: "Community Supporter" },
];

function Ticker({ className = "" }) {
  return (
    <div className={`home-ticker ${className}`} aria-hidden="true">
      <div className="home-ticker-track">
        {Array.from({ length: TICKER_REPEATS }, (_, i) => (
          <span key={i}>
            {TICKER_TEXT}
            <svg className="home-ticker-dot" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13 2 4 14h6l-1 8 9-12h-6Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

function Avatar({ person }) {
  return (
    <a href={`${pageHref("team")}#${person.key}`} className="home-avatar">
      <div className="home-avatar-img">
        <img
          src={person.image}
          alt={`${person.lead}, BIU-Racing ${person.dname || person.title}`}
          loading="lazy"
          style={{ objectPosition: person.imagePosition || "center" }}
        />
      </div>
      <b>{person.dname || person.title}</b>
      <span>{person.lead}</span>
    </a>
  );
}

// the first one fills the biggest circle
const collage = [6, 2, 3, 7, 4].map((n) =>
  mediaItems.find((m) => m.src === `/assets/media-${n}.jpeg`)
);

export default function Home() {
  const posts = useLinkedInPosts().slice(0, 3);

  return (
    <>
      <Hero />
      <Ticker />

      {/* ---------- ABOUT ---------- */}
      <section className="home-block home-about">
        <div className="home-blob home-blob-a"></div>
        <div className="wrap home-split">
          <div className="home-text">
            <Label n="01">About us</Label>
            <h2>
              What is
              <br />
              <span className="hl">BIU-Racing?</span>
            </h2>
            <p>
              Bar-Ilan University's founding Formula Student team: 70 students
              across 5 departments, building a fully electric race car from
              the ground up for FSAE Italy 2027.
            </p>
            <div className="home-actions">
              <LinkButton page="about" label="Read more" />
              <LinkButton
                href="/about/#formula-student"
                label="What is Formula Student?"
                variant="btn-ghost"
              />
            </div>
          </div>
          <div className="home-orbit">
            <div className="home-orbit-photo">
              <img src="/assets/media-3.jpeg" alt="Bar-Ilan Formula Student team working session" loading="lazy" />
            </div>
            {stats.map((s, i) => (
              <div className={`home-bubble home-bubble-${i + 1}`} key={s.l}>
                <b>{s.n}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TEAM ---------- */}
      <section className="home-block home-team">
        <div className="wrap">
          <div className="home-center-head">
            <Label n="02">The team</Label>
            <h2>
              Five departments, <span className="hl">one car.</span>
            </h2>
          </div>
          <div className="home-avatars">
            <Avatar person={captain} />
          </div>
          <div className="home-avatars">
            {departments.map((d) => (
              <Avatar person={d} key={d.key} />
            ))}
          </div>
          <div className="home-actions-center">
            <LinkButton page="team" label="Meet the team" />
            <LinkButton
              href={JOIN_FORM_URL}
              external
              label="Apply to join"
              variant="btn-ghost"
            />
          </div>
        </div>
      </section>

      {/* ---------- SPONSORS ---------- */}
      <section className="home-block home-sponsors">
        <div className="home-blob home-blob-b"></div>
        <div className="wrap home-split home-split-rev">
          <div className="home-text">
            <Label n="03">Sponsors</Label>
            <h2>
              Powering <span className="hl">the build.</span>
            </h2>
            <p>
              Every sponsor's product ships in a real competition car. We're
              early, so there's still room to shape the partnership with us.
            </p>
            <LinkButton page="sponsors" label="Partner tiers" />
          </div>
          <div className="home-tiers">
            {tiers.map((t) => (
              <a href={pageHref("sponsors")} className={`home-tier ${t.key}`} key={t.key}>
                <b>{t.name}</b>
                <span>{t.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Ticker className="home-ticker-small" />

      {/* ---------- MEDIA ---------- */}
      <section className="home-block home-media">
        <div className="wrap home-split">
          <div className="home-text">
            <Label n="04">Media</Label>
            <h2>
              Inside <span className="hl">the workshop.</span>
            </h2>
            <p>
              From the lecture hall to the workshop floor - a look at the build
              in progress.
            </p>
            <LinkButton page="media" label="See gallery" />
          </div>
          <a href={pageHref("media")} className="home-collage" aria-label="Open the media gallery">
            <div className="home-sticker" aria-hidden="true">
              <SpinText text="INSIDE THE WORKSHOP • " r={80} size={22} />
              <span className="home-sticker-core">
                <svg viewBox="0 0 24 24">
                  <path d="M4 8h3l2-3h6l2 3h3v11H4Z" />
                  <circle cx="12" cy="13" r="3.5" />
                </svg>
              </span>
            </div>
            {collage.map((m, i) => (
              <div className={`home-circle home-circle-${i + 1}`} key={m.src}>
                <img src={m.src} alt={m.alt} loading="lazy" />
              </div>
            ))}
          </a>
        </div>
      </section>

      {/* ---------- UPDATES ---------- */}
      <section className="home-block home-updates">
        <div className="home-blob home-blob-c"></div>
        <div className="wrap">
          <div className="home-center-head">
            <Label n="05">Updates</Label>
            <h2>
              Fresh off <span className="hl">the track.</span>
            </h2>
          </div>
          <div className="home-posts">
            {posts.map((u) => (
              <a
                className="home-post"
                key={u.link}
                href={u.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="home-post-top">
                  <span className={`cat-pill cat-${u.category}`}>{u.category}</span>
                  <span className="date">{u.date}</span>
                </div>
                <h3>{u.title}</h3>
              </a>
            ))}
          </div>
          <div className="home-actions-center">
            <LinkButton page="updates" label="All updates" />
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section className="home-block home-contact">
        <div className="wrap">
          <div className="home-cta">
            <div className="home-cta-ring" aria-hidden="true"></div>
            <Label n="06">Contact</Label>
            <h2>
              Got an idea? <span className="hl">Let's talk.</span>
            </h2>
            <p>Sponsoring, joining, or just curious - we'd love to hear from you.</p>
            <div className="home-actions-center">
              <LinkButton page="contact" label="Get in touch" variant="btn-dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
