import { TEAM_EMAIL } from "../data/links.js";
import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/assets/BIURacingColorLogo.png" alt="BIU-Racing logo" />
              <div className="name">BIU-RACING</div>
            </div>
            <p className="footer-tag">
              Bar-Ilan University's founding Formula Student electric vehicle
              team. Building toward FSAE Italy 2027.
            </p>
          </div>

          <div className="fcol">
            <h4>Site</h4>
            <a href="/about/">About Us</a>
            <a href="/team/">The Team</a>
            <a href="/sponsors/">Sponsors</a>
            <a href="/media/">Media</a>
            <a href="/updates/">Updates</a>
          </div>

          <div className="fcol">
            <h4>Get Involved</h4>
            <a href="/team/">Join the Team</a>
            <a href="/sponsors/">Become a Sponsor</a>
            <a href="/contact/">Contact Us</a>
          </div>

          <div className="fcol">
            <h4>Contact</h4>
            <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>
            <SocialLinks className="footer-socials" />
          </div>

          <div className="fcol">
            <h4>Visit Us</h4>
            <p className="addr-text">
              Max and Anna Webb St.
              <br />
              Ramat Gan, Israel
            </p>
            <div className="map-embed">
              <iframe
                src="https://www.google.com/maps?q=Max+and+Anna+Webb+St,+Ramat+Gan,+Israel&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BIU-Racing location"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="c">
            © 2026 BIU-RACING - BAR-ILAN FORMULA STUDENT. All Rights Reserved.
          </div>
          <div className="c credit">Website built by Tair Sackstein</div>
        </div>
      </div>
      <div className="checker-chess"></div>
    </footer>
  );
}
