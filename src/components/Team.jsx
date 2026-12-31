import { useCallback, useEffect, useRef, useState } from "react";
import { captain, departments } from "../data/departments.jsx";
import { JOIN_FORM_URL } from "../data/links.js";
import Label from "./Label.jsx";
import LinkButton from "./LinkButton.jsx";
import RecruitSlides from "./RecruitSlides.jsx";

// A card with the photo and role; pressing it opens a pop-up with the description.
function Person({ person, active, className = "" }) {
  const role = person.dname || person.title;
  const popup = useRef(null);
  const close = () => popup.current.close();
  return (
    <article
      id={person.key}
      className={`p-org-person ${className}${active ? " active" : ""}`}
    >
      <button
        type="button"
        className="p-org-card"
        aria-haspopup="dialog"
        onClick={() => popup.current.showModal()}
      >
        <span className="p-org-img">
          <img
            src={person.image}
            alt=""
            style={{ objectPosition: person.imagePosition || "center" }}
          />
          <span className="p-org-plus" aria-hidden="true">
            +
          </span>
        </span>
        <span className="p-org-text">
          <b>{role}</b>
          <span>{person.lead}</span>
        </span>
      </button>
      <dialog
        ref={popup}
        className="p-org-popup"
        aria-labelledby={`${person.key}-title`}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div>
          <button
            type="button"
            className="p-org-close"
            aria-label="Close"
            onClick={close}
          >
            ✕
          </button>
          <img
            src={person.image}
            alt=""
            style={{ objectPosition: person.imagePosition || "center" }}
          />
          <div>
            <h2 id={`${person.key}-title`}>{role}</h2>
            <strong>{person.lead}</strong>
            <p>{person.body}</p>
          </div>
        </div>
      </dialog>
    </article>
  );
}

export default function Team() {
  const [active, setActive] = useState("");

  // "/team/#business" opens with that person highlighted. Done after the
  // first render so it matches the prerendered HTML.
  useEffect(() => {
    function readHash() {
      setActive(window.location.hash.slice(1));
    }
    readHash();
    window.addEventListener("popstate", readHash);
    return () => window.removeEventListener("popstate", readHash);
  }, []);

  const [slidesOpen, setSlidesOpen] = useState(false);
  const closeSlides = useCallback(() => setSlidesOpen(false), []);

  return (
    <>
      <section className="home-block p-first tint-navy">
        <div className="wrap">
          <div className="home-center-head">
            <Label n="02">The team</Label>
            <h1 className="p-title">
              Meet <span className="hl">the team.</span>
            </h1>
          </div>

          <div className="p-org">
            <Person
              person={captain}
              active={active === captain.key}
              className="p-org-captain"
            />
            <ul className="p-org-deps">
              {departments.map((d) => (
                <li key={d.key}>
                  <Person person={d} active={active === d.key} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-block tint-black">
        <div className="wrap">
          <div className="p-join">
            <div className="p-join-num" aria-hidden="true">
              +1
            </div>
            <div className="home-text">
              <h2>
                Want in on <span className="hl">the build?</span>
              </h2>
              <p>
                No matter what you study,
                you'll get hands-on experience by building something real.
              </p>
              <div className="home-actions">
                <LinkButton
                  href={JOIN_FORM_URL}
                  external
                  label="Apply to join"
                />
                <button
                  type="button"
                  className="btn btn-ghost link-btn"
                  onClick={() => setSlidesOpen(true)}
                >
                  See open roles
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <RecruitSlides open={slidesOpen} onClose={closeSlides} />
    </>
  );
}
