import { useState } from "react";
import { useLinkedInPosts } from "../hooks/useLinkedInPosts.js";
import Label from "./Label.jsx";
import SocialLinks from "./SocialLinks.jsx";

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
          <SocialLinks names className="p-follow-circles" />
        </div>
      </section>
    </>
  );
}
