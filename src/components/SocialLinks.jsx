import { FACEBOOK_URL, INSTAGRAM_URL, LINKEDIN_URL } from "../data/links.js";

// "inactive" ones show their icon but don't lead anywhere yet
// shown in this order everywhere
const socials = {
  linkedin: {
    name: "LinkedIn",
    url: LINKEDIN_URL,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8" cy="8.2" r="1" />
        <path d="M8 11.5v6M12 11.5v6M12 14c0-1.4 1-2.5 2.4-2.5s2.4 1.1 2.4 2.5v3.5" />
      </>
    ),
  },
  instagram: {
    name: "Instagram",
    url: INSTAGRAM_URL,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" />
      </>
    ),
  },
  facebook: {
    name: "Facebook",
    url: FACEBOOK_URL,
    inactive: true,
    icon: (
      <path d="M14 21v-7h2.5l.5-3H14V9c0-.9.3-1.5 1.7-1.5H17V4.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H8v3h2.6v7Z" />
    ),
  },
};

export default function SocialLinks({ className, names = false }) {
  return (
    <div className={className}>
      {Object.keys(socials).map((key) => (
        <a
          key={key}
          {...(socials[key].inactive
            ? { role: "link", "aria-disabled": true }
            : { href: socials[key].url, target: "_blank", rel: "noopener noreferrer" })}
          aria-label={names ? undefined : socials[key].name}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {socials[key].icon}
          </svg>
          {names && socials[key].name}
        </a>
      ))}
    </div>
  );
}
