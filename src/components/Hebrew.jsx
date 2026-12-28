import { useCallback, useState } from "react";
import { parts } from "../data/competition.js";
import { departments } from "../data/departments.jsx";
import { JOIN_FORM_URL } from "../data/links.js";
import LinkButton from "./LinkButton.jsx";
import RecruitSlides from "./RecruitSlides.jsx";

const rings = [
  { n: "1", l: "נבחרת ראשונה בבר אילן" },
  { n: "60", l: "סטודנטים" },
  { n: "5", l: "מחלקות" },
  { n: "2027", l: "שנת התחרות" },
];

const points = Object.fromEntries(parts.map((p) => [p.key, p.n]));
const stages = [
  {
    n: points.inspection,
    unit: "בדיקות",
    title: "עוברים בדיקות",
    text: "סוללה, חשמל, מכניקה, בלמים ועוד. רק רכב שעבר הכול עולה למסלול.",
  },
  {
    n: points.static,
    unit: "נקודות",
    title: "מציגים",
    text: "שופטים בוחנים את התכנון ההנדסי, העלויות והתוכנית העסקית.",
  },
  {
    n: points.dynamic,
    unit: "נקודות",
    title: "נוהגים",
    text: "תאוצה, פניות, הקפה מהירה ומרוץ סיבולת של כ-22 ק״מ.",
  },
];

const hebrewDepartments = {
  mechanical: { name: "מכניקה", text: "שלדה, מרכב, מתלים ודינמיקת רכב." },
  electrical: { name: "חשמל", text: "מתח גבוה, מתח נמוך, מנוע ובקרת מנוע." },
  embedded: { name: "מערכות משובצות", text: "הבקרה האלקטרונית והתוכנה של הרכב." },
  business: { name: "עסקים", text: "שיווק, חסויות, תקציב ולוגיסטיקה." },
  product: { name: "ניהול מוצר", text: "לוחות זמנים ותיאום בין המחלקות." },
};

const questions = [
  {
    q: "מי יכול להצטרף?",
    a: "סטודנטים וסטודנטיות מכל הפקולטות בבר אילן, לא רק מהנדסה.",
  },
  {
    q: "איך מצטרפים לפורמולה סטודנט?",
    a: (
      <>
        ממלאים את{" "}
        <a href={JOIN_FORM_URL} target="_blank" rel="noopener noreferrer">
          טופס ההצטרפות
        </a>
        .
      </>
    ),
  },
  {
    q: "מה מקבלים מזה?",
    a: "ניסיון מעשי בזמן התואר, עבודת צוות וקשרים בתעשייה. הפרויקט הוא בהתנדבות.",
  },
  {
    q: "איך נותנים חסות לנבחרת?",
    a: (
      <>
        מציצים ב<a href="/sponsors/">מסלולי החסות</a> (באנגלית) ו
        <a href="/contact/">כותבים לנו</a>.
      </>
    ),
  },
];

export default function Hebrew() {
  const [slidesOpen, setSlidesOpen] = useState(false);
  const closeSlides = useCallback(() => setSlidesOpen(false), []);

  return (
    <>
      <div className="p-he" lang="he" dir="rtl">
        <section className="home-block p-first tint-green">
          <div className="wrap p-about-intro">
            <div className="p-about-photo">
              <img src="/assets/about-team.jpg" alt="נבחרת הפורמולה סטודנט של אוניברסיטת בר אילן" />
            </div>
            <div className="home-text">
              <h1 className="p-title">
                פורמולה סטודנט <span className="hl">בר אילן</span>
              </h1>
              <p>
                אנחנו BIU Racing, נבחרת המרוצים של אוניברסיטת בר אילן. אנחנו
                בונים מאפס רכב מרוץ חשמלי ויוצאים איתו לתחרות פורמולה סטודנט
                באיטליה ב-2027.
              </p>
              <div className="home-actions">
                <LinkButton href={JOIN_FORM_URL} external label="הצטרפו לנבחרת" />
                <button
                  type="button"
                  className="btn btn-ghost link-btn"
                  onClick={() => setSlidesOpen(true)}
                >
                  תפקידים פתוחים
                </button>
              </div>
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

        <section className="home-block tint-navy">
          <div className="wrap">
            <div className="home-center-head">
              <h2>
                מה זה <span className="hl">פורמולה סטודנט?</span>
              </h2>
              <p>
                פורמולה 1 לסטודנטים: תחרות הנדסה בינלאומית שבה קבוצות
                מאוניברסיטאות מכל העולם מתכננות, בונות ומריצות רכב מרוץ משלהן.
              </p>
            </div>
            <ol className="p-he-stages">
              {stages.map((s) => (
                <li key={s.title}>
                  <div className="p-he-num">
                    <b>{s.n}</b>
                    <span>{s.unit}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-block tint-black">
          <div className="wrap">
            <div className="home-center-head">
              <h2>
                חמש מחלקות, <span className="hl">רכב אחד</span>
              </h2>
            </div>
            <ul className="p-he-deps">
              {departments.map((d) => (
                <li key={d.key}>
                  <div className="p-team-icon">{d.icon()}</div>
                  <h3>{hebrewDepartments[d.key].name}</h3>
                  <p>{hebrewDepartments[d.key].text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="home-block tint-teal">
          <div className="wrap">
            <div className="home-center-head">
              <h2>
                רוצים <span className="hl">להצטרף?</span>
              </h2>
            </div>
            <div className="p-he-faq">
              {questions.map((x) => (
                <div key={x.q}>
                  <h3>{x.q}</h3>
                  <p>{x.a}</p>
                </div>
              ))}
            </div>
            <div className="home-actions-center">
              <LinkButton href={JOIN_FORM_URL} external label="לטופס ההצטרפות" />
              <LinkButton page="contact" label="צרו קשר" variant="btn-ghost" />
            </div>
          </div>
        </section>
      </div>
      <RecruitSlides open={slidesOpen} onClose={closeSlides} />
    </>
  );
}
