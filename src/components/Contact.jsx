import { useEffect, useState } from "react";
import { TEAM_EMAIL } from "../data/links.js";
import Label from "./Label.jsx";

const reasons = ["Sponsorship", "General Info", "Else"];

export default function Contact() {
  const [reason, setReason] = useState("");
  const [email, setEmail] = useState({ value: "", ok: false });
  const [message, setMessage] = useState("");
  const [mail, setMail] = useState("idle"); // idle, opening, opened or failed

  const steps = [reason !== "", email.ok, message.trim() !== ""];
  const done = steps.filter(Boolean).length;
  const ready = done === steps.length;

  // A page can't ask whether the email app opened, but it does lose focus when
  // that happens. If it still has focus after a few seconds, nothing opened.
  useEffect(() => {
    if (mail !== "opening" && mail !== "failed") return;
    const opened = () => setMail("opened");
    window.addEventListener("blur", opened);
    const timer = mail === "opening" ? setTimeout(() => setMail("failed"), 3000) : 0;
    return () => {
      window.removeEventListener("blur", opened);
      clearTimeout(timer);
    };
  }, [mail]);

  // The site has no server, so this opens the visitor's own email app with
  // everything filled in; they press send there.
  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Website contact: ${reason}`);
    const body = encodeURIComponent(`${message}

Reply to: ${email.value}`);
    setMail("opening");
    window.location.href = `mailto:${TEAM_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="home-block p-first tint-green">
      <div className="wrap">
        <div className="home-center-head p-contact-head">
          <Label n="06">Contact</Label>
          <h1 className="p-title">
            Ready, set, <span className="hl">talk.</span>
          </h1>
        </div>

        <div className={`p-lights${ready ? " go" : ""}`} aria-hidden="true">
          {steps.map((on, i) => (
            <div className={`p-light${on ? " on" : ""}`} key={i}>
              {i + 1}
            </div>
          ))}
        </div>
        <p className="p-lights-text" aria-live="polite">
          {ready ? "Green light. Hit send!" : `${done} of ${steps.length} done`}
        </p>

        <form className="p-form" onSubmit={handleSubmit}>
          <fieldset>
            <legend>
              <i>1</i>What's it about?
            </legend>
            <div className="p-reasons">
              {reasons.map((r) => (
                <label key={r}>
                  <input
                    type="radio"
                    name="reason"
                    value={r}
                    required
                    checked={reason === r}
                    onChange={() => setReason(r)}
                  />
                  <span>{r}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="contact-email">
              <i>2</i>Your email
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@email.com"
              required
              onChange={(e) => setEmail({ value: e.target.value, ok: e.target.checkValidity() })}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-message">
              <i>3</i>Your message
            </label>
            <textarea
              id="contact-message"
              required
              placeholder="Tell us a bit about what you're looking for..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            Send message
          </button>
          <p className="p-form-note" role="status">
            {mail === "opened" && "Opened in email"}
            {mail === "failed" && (
              <>
                Nothing opened? Write to us at{" "}
                <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
