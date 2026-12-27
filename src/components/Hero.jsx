import SocialLinks from "./SocialLinks.jsx";
import { SpinText } from "./SpinBadge.jsx";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div
        className="checker"
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}
      ></div>

      <div className="hero-spin" aria-hidden="true">
        <SpinText
          text="THE ROAD TO FSAE ITALY 2027 • "
          r={80}
          repeat={2}
          className="hero-spin-text"
        />
        <svg viewBox="0 0 24 24" className="hero-spin-bolt">
          <path d="M13 2 4 14h6l-1 8 9-12h-6Z" />
        </svg>
      </div>

      <div className="hero-meta">
        <div className="tag">
          Motor
          <br />
          <b>Electric</b>
        </div>
        <div className="tag">
          Target Race
          <br />
          <b>FSAE Italy 2027</b>
        </div>
        <div className="tag">
          Build Complete
          <br />
          <b>May 2027</b>
        </div>
      </div>

      <div className="hero-content">
        <div className="eyebrow">Bar-Ilan's 1st Formula Student Team</div>
        <h1>
          Starting from zero. Racing for <em>everything.</em>
        </h1>
        <p className="sub">
          65 volunteer students across five departments, designing and building
          a fully electric race car from scratch - headed for FSAE Italy 2027.
        </p>
        <div className="hero-actions">
          <a href="/sponsors/" className="btn btn-primary hero-primary">
            Become a Sponsor
          </a>
          <a href="/team/" className="btn btn-ghost hero-ghost">
            Meet the Team
          </a>
        </div>
        <SocialLinks show={["linkedin", "instagram", "facebook"]} inactive={["facebook"]} className="hero-socials" />
      </div>
    </section>
  );
}
