"use client";

import { useState } from "react";

// There is no backend yet: submitting opens the visitor's own email app with
// the message filled in. To send directly from the site, replace `handleSubmit`
// with a call to a form service or a server action.
export default function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n${name}\n${from}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name" className="label-sm">
          Your name
        </label>
        <input id="name" name="name" type="text" className="input" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email" className="label-sm">
          Your email
        </label>
        <input id="email" name="email" type="email" className="input" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="message" className="label-sm">
          Message
        </label>
        <textarea id="message" name="message" className="input" rows={6} required />
      </div>
      <button type="submit" className="cta">
        <span className="cta-icon" aria-hidden="true">
          →
        </span>
        Send message
      </button>
      <p className="label-sm muted" role="status">
        {opened
          ? "Your email app should have opened with the message ready to send. If it did not, copy the address instead."
          : "Sending opens your email app with this message filled in."}
      </p>
    </form>
  );
}
