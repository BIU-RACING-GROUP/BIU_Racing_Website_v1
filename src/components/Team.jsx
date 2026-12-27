import { useCallback, useEffect, useState } from "react";
import { captain, departments } from "../data/departments.jsx";
import { JOIN_FORM_URL } from "../data/links.js";
import Label from "./Label.jsx";
import LinkButton from "./LinkButton.jsx";
import RecruitSlides from "./RecruitSlides.jsx";

const RADIUS = 38; // distance of the department circles from the centre, in %

function spot(i) {
  const angle = ((-90 + i * (360 / departments.length)) * Math.PI) / 180;
  return { x: 50 + RADIUS * Math.cos(angle), y: 50 + RADIUS * Math.sin(angle) };
}

function WheelPerson({ person, active, onSelect, className = "", style }) {
  return (
    <button
      type="button"
      className={`p-wheel-person ${className}${active ? " active" : ""}`}
      style={style}
      aria-pressed={active}
      onClick={() => onSelect(person)}
    >
      <span className="p-wheel-img">
        <img
          src={person.image}
          alt=""
          style={{ objectPosition: person.imagePosition || "center" }}
        />
      </span>
      <span className="p-wheel-name">{person.dname || person.title}</span>
    </button>
  );
}

export default function Team() {
  const [active, setActive] = useState(captain);

  // "/team/#business" opens with that circle already selected. Done after the
  // first render so it matches the prerendered HTML.
  useEffect(() => {
    function selectFromHash() {
      const key = window.location.hash.slice(1);
      const person = [captain, ...departments].find((p) => p.key === key);
      if (person) setActive(person);
    }
    selectFromHash();
    window.addEventListener("popstate", selectFromHash);
    return () => window.removeEventListener("popstate", selectFromHash);
  }, []);

  const [slidesOpen, setSlidesOpen] = useState(false);
  const closeSlides = useCallback(() => setSlidesOpen(false), []);

  return (
    <>
      <section className="home-block p-first tint-navy">
        <div className="wrap p-team">
          <div className="p-team-head">
            <Label n="02">The team</Label>
            <h1 className="p-title">
              Meet <span className="hl">the team.</span>
            </h1>
          </div>

          <div className="p-wheel">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r={RADIUS} />
              {departments.map((d, i) => {
                const { x, y } = spot(i);
                return (
                  <line
                    key={d.key}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    className={d.key === active.key ? "active" : undefined}
                  />
                );
              })}
            </svg>
            <WheelPerson
              person={captain}
              active={active.key === captain.key}
              onSelect={setActive}
              className="p-wheel-captain"
              style={{ left: "50%", top: "50%" }}
            />
            {departments.map((d, i) => {
              const { x, y } = spot(i);
              return (
                <WheelPerson
                  key={d.key}
                  person={d}
                  active={active.key === d.key}
                  onSelect={setActive}
                  style={{ left: `${x}%`, top: `${y}%` }}
                />
              );
            })}
          </div>

          <div className="p-team-info" aria-live="polite">
            <div key={active.key}>
              <div className="p-team-icon">{active.icon()}</div>
              <h3>{active.title || active.dname}</h3>
              <strong>{active.lead}</strong>
              <p>{active.body}</p>
            </div>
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
