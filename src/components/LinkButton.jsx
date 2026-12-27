import { pageHref } from "../router.js";

export default function LinkButton({ page, href, label, variant = "btn-primary", external }) {
  return (
    <a
      href={href || pageHref(page)}
      className={`btn link-btn ${variant}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label}
    </a>
  );
}
