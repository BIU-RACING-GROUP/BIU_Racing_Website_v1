import { useState } from "react";
import { classes, facts, parts, RULES_URL } from "../data/competition.js";

export default function Competition() {
  const [active, setActive] = useState(parts[0]);

  return (
    <section className="home-block tint-teal" id="competition">
      <div className="wrap">
        <div className="home-center-head">
          <h2>
            Inside <span className="hl">FSAE Italy.</span>
          </h2>
          <p>
            Our competition takes place at the Riccardo Paletti Circuit in
            Varano de' Melegari.
          </p>
        </div>

        <dl className="p-facts">
          {facts.map((f) => (
            <div key={f.l}>
              <dt>{f.l}</dt>
              <dd>{f.n}</dd>
            </div>
          ))}
        </dl>

        <ul className="p-classes" aria-label="Competition classes">
          {classes.map((c) => (
            <li className={c.ours ? "ours" : undefined} key={c.name}>
              <b>{c.name}</b> {c.text}
              {c.ours && " (that's us)"}
            </li>
          ))}
        </ul>

        <div className="p-parts">
          {parts.map((p) => (
            <button
              type="button"
              key={p.key}
              className={p.key === active.key ? "active" : undefined}
              aria-pressed={p.key === active.key}
              onClick={() => setActive(p)}
            >
              <b>{p.n}</b>
              <span>{p.unit}</span>
              <strong>{p.name}</strong>
            </button>
          ))}
        </div>

        <div className="p-part" key={active.key}>
          <p className="p-part-intro">{active.intro}</p>
          <ol className={`p-part-items ${active.key}`}>
            {active.items.map((item, i) => (
              <li key={item.title}>
                <i>{item.points || i + 1}</i>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="p-source">
          Points from the{" "}
          <a href={RULES_URL} target="_blank" rel="noopener noreferrer">
            FSAE Italy 2026 rules
          </a>
          .
        </p>
      </div>
    </section>
  );
}
