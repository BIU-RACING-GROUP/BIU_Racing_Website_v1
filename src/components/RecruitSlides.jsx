import { useEffect, useState } from "react";
import { INSTAGRAM_URL } from "../data/links.js";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#0E1F21",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const roles = [
  {
    title: "שיווק",
    text: "מנהלים את הרשתות החברתיות, יוצרים תוכן וסרטונים ומספרים את הסיפור שלנו.",
    icon: (
      <svg {...iconProps} aria-label="שיווק">
        <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
        <path d="M15 9a4 4 0 0 1 0 6" />
        <path d="M18 6.5a8 8 0 0 1 0 11" />
      </svg>
    ),
  },
  {
    title: "משאבי אנוש",
    text: "מגייסים ומלווים את חברי הקבוצה ודואגים שכולם מרגישים שייכים.",
    icon: (
      <svg {...iconProps} aria-label="משאבי אנוש">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
        <circle cx="17.5" cy="9" r="2.5" />
        <path d="M17 14.2c2.7 0 4.7 1.7 4.7 4.3" />
      </svg>
    ),
  },
  {
    title: "קשרי חוץ",
    text: "יוצרים קשר עם חברות ושותפים מהתעשייה ובונים איתם קשרים לאורך זמן.",
    icon: (
      <svg {...iconProps} aria-label="קשרי חוץ">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </svg>
    ),
  },
  {
    title: "תפעול",
    text: "מארגנים את העבודה השוטפת: לוגיסטיקה, רכש ותיאום בין הענפים.",
    icon: (
      <svg {...iconProps} aria-label="תפעול">
        <circle cx="12" cy="12" r="6.5" />
        <circle cx="12" cy="12" r="2.6" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
      </svg>
    ),
  },
  {
    title: "אירועים",
    text: "מפיקים כנסים ומפגשים, מתכננים כל אירוע ומתאמים הכול עד הרגע האחרון.",
    icon: (
      <svg {...iconProps} aria-label="אירועים">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4M9 15.5l2 2 4-4" />
      </svg>
    ),
  },
];

function SlideTop({ tag, num }) {
  return (
    <>
      <div className="rs-logo">
        <img src="/assets/logo-icon.png" alt="לוגו BIU Racing" />
      </div>
      <p className="rs-road" dir="ltr">
        THE ROAD TO FSAE ITALY 2027
      </p>
      <p className="rs-tag" dir="ltr">
        <span>{tag}</span>
        <b>{num}</b>
      </p>
    </>
  );
}

function TeamSlide() {
  return (
    <div className="rs-slide rs-team" lang="he" dir="rtl">
      <SlideTop tag="JOIN THE TEAM" num="01" />
      <h2>
        רוצים להגיע לעבודה <span className="rs-hl">עם ניסיון בכיס?</span>
      </h2>
      <p className="rs-lead">
        סטודנטים מכל הפקולטות מרכיבים יחד רכב מירוץ ויוצאים לתחרות הבינלאומית
        באיטליה ב-2027.
      </p>
      <div className="rs-grid">
        {roles.map((r) => (
          <div className="rs-role" key={r.title}>
            <div className="rs-ico">{r.icon}</div>
            <div className="rs-txt">
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          </div>
        ))}
        <div className="rs-vol">
          <h3>זה פרויקט בהתנדבות</h3>
          <p>מי שמצטרף משקיע בו זמן רב, ומקבל על כך ניסיון אמיתי.</p>
        </div>
      </div>
      <p className="rs-support">
        לפרויקט תמיכה עצומה מהאוניברסיטה: הנשיא והמנכ״ל נותנים גב חזק לכל מי
        שנמצא בו, וזה פותח עוד המון דלתות.
      </p>
    </div>
  );
}

function ShareSlide() {
  return (
    <div className="rs-slide rs-share" lang="he" dir="rtl">
      <SlideTop tag="SHARE & JOIN" num="02" />
      <h2>
        הצטרפו, <span className="rs-hl">ותביאו איתכם חבר</span>
      </h2>
      <div className="rs-row">
        <div className="rs-left">
          <p className="rs-sub">
            סרקו את הברקוד לאינסטגרם שלנו.
            <br />
            ההרשמה לקבוצה היא דרך&nbsp;האתר (JOIN US).
          </p>
          <p className="rs-google">חפשו אותנו בגוגל:</p>
          <p className="rs-pill">BIU-RACING</p>
          <div className="rs-icons" dir="ltr">
            <svg viewBox="0 0 96 96" role="img" aria-label="LinkedIn">
              <rect x="4" y="4" width="88" height="88" rx="16" fill="#B5F86A" />
              <rect x="20" y="38" width="12" height="38" fill="#142A2C" />
              <circle cx="26" cy="25" r="7" fill="#142A2C" />
              <path d="M40 38h11v5c3-4 7-6 13-6 10 0 14 6 14 16v23H66V55c0-5-2-8-7-8s-8 3-8 8v21H40z" fill="#142A2C" />
            </svg>
            <svg viewBox="0 0 96 96" role="img" aria-label="Instagram">
              <rect x="6" y="6" width="84" height="84" rx="24" fill="none" stroke="#B5F86A" strokeWidth="7" />
              <circle cx="48" cy="48" r="20" fill="none" stroke="#B5F86A" strokeWidth="7" />
              <circle cx="71" cy="25" r="5" fill="#B5F86A" />
            </svg>
            <svg viewBox="0 0 96 96" role="img" aria-label="Facebook">
              <circle cx="48" cy="48" r="44" fill="#B5F86A" />
              <path d="M53 86V54h11l2-13H53v-8c0-4 2-7 7-7h7V15c-2 0-6-1-11-1-11 0-17 7-17 18v9H28v13h11v32z" fill="#142A2C" />
            </svg>
          </div>
        </div>
        <div className="rs-qrwrap">
          <img className="rs-qrcap" src="/assets/recruit-qr-caption.png" alt="" />
          {/* tappable, since a phone can't scan its own screen */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "flex" }}
          >
            <img
              className="rs-qr"
              src="/assets/recruit-qr.png"
              alt="ברקוד לאינסטגרם של BIU Racing"
            />
          </a>
        </div>
      </div>
    </div>
  );
}

const slides = [TeamSlide, ShareSlide];

export default function RecruitSlides({ open, onClose }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    setIndex(0);
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, slides.length - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
    }
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;
  const Slide = slides[index];

  return (
    <div className="rs-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="BIU Racing recruitment">
      <div className="rs-frame" onClick={(e) => e.stopPropagation()}>
        <button className="rs-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <div className="rs-stage">
          <Slide />
        </div>
        <div className="rs-nav">
          <button
            className="rs-arrow"
            onClick={() => setIndex((i) => i - 1)}
            disabled={index === 0}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <div className="rs-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`rs-dot${i === index ? " active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            className="rs-arrow"
            onClick={() => setIndex((i) => i + 1)}
            disabled={index === slides.length - 1}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
