import Label from "./Label.jsx";
import LinkButton from "./LinkButton.jsx";
import { SpinText } from "./SpinBadge.jsx";

const tiers = [
  {
    key: "platinum",
    name: "Platinum",
    label: "Lead Technical Partner",
    perks: [
      "Logo on livery + car",
      "Named case study",
      "On-site engineering access",
      "Investor deck placement",
    ],
    icon: (
      <svg className="icon" viewBox="0 0 24 24">
        <path d="M6 3h12l3 5-9 13L3 8Z" />
        <path d="M3 8h18M9 3l3 5 3-5M12 8l-3 13M12 8l3 13" />
      </svg>
    ),
  },
  {
    key: "gold",
    name: "Gold",
    label: "Component Partner",
    perks: [
      "Logo on car + site",
      "Social media features",
      "Competition day passes",
    ],
    icon: (
      <svg className="icon" viewBox="0 0 24 24">
        <circle cx="12" cy="14" r="6" />
        <path d="M9 8 6 2m9 6 3-6M9.5 12.5l1.8 1.8L15 10.5" />
      </svg>
    ),
  },
  {
    key: "silver",
    name: "Silver",
    label: "Supporting Partner",
    perks: ["Logo on website", "Quarterly update tag"],
    icon: (
      <svg className="icon" viewBox="0 0 24 24">
        <path d="M12 3 3 7v6c0 5 4 7.5 9 8 5-.5 9-3 9-8V7Z" />
      </svg>
    ),
  },
  {
    key: "bronze",
    name: "Bronze",
    label: "Community Supporter",
    perks: ["Name on supporters wall", "Thank-you shoutout"],
    icon: (
      <svg className="icon" viewBox="0 0 24 24">
        <path d="M8 12H3l2-6h4Zm8 0h5l-2-6h-4ZM8 12l1 8h6l1-8M8 12h8" />
      </svg>
    ),
  },
];

export default function Sponsors() {
  return (
    <>
      <section className="home-block p-first tint-black">
        <div className="wrap">
          <div className="home-center-head">
            <Label n="03">Sponsors</Label>
            <h1 className="p-title">
              Pick your place
              <br />
              <span className="hl">on the podium.</span>
            </h1>
          </div>
          <ol className="p-podium">
            {tiers.map((t, i) => (
              <li className={`p-step ${t.key}`} key={t.key}>
                <div className="p-medal">{t.icon}</div>
                <div className="p-step-block">
                  <b aria-hidden="true">{i + 1}</b>
                  <h3>{t.name}</h3>
                  <em>{t.label}</em>
                  <ul>
                    {t.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-block tint-teal">
        <div className="wrap home-split">
          <div className="home-text">
            <h2>
              Your product, <span className="hl">in a real race car.</span>
            </h2>
            <p>
              Sponsoring a Formula Student team puts your product into a car
              that competes. We're early, so there's still room to shape the
              partnership together.
            </p>
            <LinkButton page="contact" label="Partner with us" />
          </div>
          <div className="p-season">
            <SpinText text="OPEN FOR SPONSORS • " r={90} size={15} />
            <div className="p-season-core">
              <span>Season</span>
              <b>26/27</b>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
