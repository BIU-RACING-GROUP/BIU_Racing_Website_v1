import { useState } from "react";
import { useLinkedInPosts } from "../hooks/useLinkedInPosts.js";
import Label from "./Label.jsx";

const PAGE_SIZE = 6;

// "December 7, 2026" -> ["December", "7", "2026"]
function dateParts(date) {
  return date.split(/[\s,]+/);
}

export default function Updates() {
  const posts = useLinkedInPosts();
  const [visible, setVisible] = useState(PAGE_SIZE);

  return (
    <>
      <section className="home-block p-first tint-navy">
        <div className="wrap home-center-head p-updates-head">
          <Label n="05">Updates</Label>
          <h1 className="p-title">
            Fresh off <span className="hl">the track.</span>
          </h1>
        </div>
      </section>

      <section className="home-block tint-black">
        <div className="wrap">
          <ol className="p-timeline">
            {posts.slice(0, visible).map((u) => {
              const [month, day, year] = dateParts(u.date);
              return (
                <li key={u.link}>
                  <div className="p-date">
                    <span>{month.slice(0, 3)}</span>
                    <b>{day}</b>
                    <span>{year}</span>
                  </div>
                  <article>
                    <span className={`cat-pill cat-${u.category}`}>{u.category}</span>
                    <h3>{u.title}</h3>
                    <p>{u.description}</p>
                    <a
                      href={u.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      aria-label={`Read more: ${u.title}`}
                    >
                      Read more
                    </a>
                  </article>
                </li>
              );
            })}
          </ol>
          {visible < posts.length && (
            <div className="home-actions-center">
              <button
                type="button"
                className="btn btn-ghost link-btn"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              >
                Show more ({posts.length - visible})
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="home-block tint-green">
        <div className="wrap p-follow">
          <h2>
            Stay in <span className="hl">the loop.</span>
          </h2>
          <a
            href="https://www.instagram.com/biu_racing?igsh=Mmxra2ZuMnlwdzEz&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="p-follow-circle"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.3" cy="6.7" r="0.6" />
            </svg>
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/company/bar-ilan-racing/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-follow-circle p-follow-alt"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8" cy="8.2" r="1" />
              <path d="M8 11.5v6M12 11.5v6M12 14c0-1.4 1-2.5 2.4-2.5s2.4 1.1 2.4 2.5v3.5" />
            </svg>
            LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}
