import Competition from "./Competition.jsx";
import Label from "./Label.jsx";

const rings = [
  { n: "1st", l: "FS team at BIU" },
  { n: "65", l: "Team members" },
  { n: "5", l: "Departments" },
  { n: "2027", l: "Race year" },
];

// "done" entries come from the team's LinkedIn posts (public/assets/linkedIn_posts.json)
const roadmap = [
  {
    date: "Mar 2026",
    title: "Team launch",
    text: "Over 300 students came to our launch event.",
    done: true,
  },
  {
    date: "Sep 2026",
    title: "Research in Italy",
    text: "We followed inspections and events at Formula SAE Italy.",
    done: true,
  },
  {
    date: "Oct 2026",
    title: "Battery design",
    text: "Battery pack configuration finalized.",
    done: true,
  },
  {
    date: "Nov 2026",
    title: "System layout",
    text: "Electrical and Mechanical agreed on the car's initial layout.",
    done: true,
  },
  {
    date: "May 2027",
    title: "Car complete",
    text: "The full car is built and ready for testing.",
  },
  {
    date: "Sept 2027",
    title: "Race day",
    text: "We compete at Formula SAE Italy.",
  },
];

const checks = ["Battery", "Electrical", "Mechanical", "Tilt", "Rain", "Brakes"];
const dynamicEvents = ["Acceleration", "Skidpad", "Autocross", "Endurance", "Efficiency"];
const staticEvents = ["Engineering design", "Cost & manufacturing", "Business plan"];

export default function About() {
  return (
    <>
      <section className="home-block p-first tint-green">
        <div className="wrap p-about-intro">
          <div className="p-about-photo">
            <img src="/assets/about-team.jpg" alt="The BIU-Racing Formula Student team at Bar-Ilan University" />
          </div>
          <div className="home-text">
            <Label n="01">About us</Label>
            <h1 className="p-title">
              What is
              <br />
              <span className="hl">BIU-Racing?</span>
            </h1>
            <p>
              Bar-Ilan University's founding Formula Student electric team.
              Engineers, designers, marketers and business minds work side by
              side to build a competition-grade electric race car from the
              ground up.
            </p>
          </div>
        </div>
        <div className="wrap">
          <div className="p-rings">
            {rings.map((r) => (
              <div className="p-ring" key={r.l}>
                <b>{r.n}</b>
                <span>{r.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-block tint-navy" id="formula-student">
        <div className="wrap home-split">
          <div className="home-text">
            <h2>
              What is
              <br />
              <span className="hl">Formula Student?</span>
            </h2>
            <p>
              The world's largest student engineering competition, also known
              as Formula SAE (FSAE). Think Formula 1 for students: every year,
              hundreds of university teams design, build and race a car from
              scratch.
            </p>
            <p>
              Before anything else, the car goes through technical and
              mechanical checks. Only a car that passes them all is allowed to
              drive.
            </p>
            <p>
              Teams then collect points in two kinds of events. In static
              events, judges from the industry review the design, the costs and
              the business plan. In dynamic events, the car is driven on track.
            </p>
          </div>
          <div>
            <div className="p-checks">
              <b>First</b>
              <strong>Technical &amp; mechanical checks</strong>
              <ul>
                {checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="p-checks-arrow" aria-hidden="true">
              ↓
            </div>
            <div className="p-venn">
              <div className="p-venn-circle">
                <b>{dynamicEvents.length}</b>
                <strong>Dynamic events</strong>
                <em>Car drives on track</em>
                {dynamicEvents.map((e) => (
                  <span key={e}>{e}</span>
                ))}
              </div>
              <div className="p-venn-circle p-venn-alt">
                <b>{staticEvents.length}</b>
                <strong>Static events</strong>
                <em>Judged off track</em>
                {staticEvents.map((e) => (
                  <span key={e}>{e}</span>
                ))}
              </div>
              <div className="p-venn-mid">
                <b>1</b>
                <span>car</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Competition />

      <section className="home-block tint-black">
        <div className="wrap">
          <div className="home-center-head">
            <h2>
              The road to <span className="hl">2027.</span>
            </h2>
          </div>
          <ol className="p-road">
            {roadmap.map((r) => (
              <li className={r.done ? "done" : undefined} key={r.title}>
                <i aria-hidden="true">{r.done ? "✓" : ""}</i>
                <b>{r.date}</b>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <span>{r.done ? "Done" : "Planned"}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
