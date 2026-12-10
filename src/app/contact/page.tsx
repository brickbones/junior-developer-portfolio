import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Get in touch",
  description: "Send a message or copy my email address.",
};

const channels = [
  { label: "GitHub", value: "See the code behind each project", href: site.github },
  { label: "LinkedIn", value: "Connect or send a message", href: site.linkedin },
];

export default function ContactPage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid contact-grid">
          <div className="hero-copy">
            <span className="eyebrow">Get in touch</span>
            <h1 className="display-hero">Have a role or a project in mind? Let&apos;s talk.</h1>
            <p className="dek-lg">
              Fill in the form, or copy my email address and write from wherever you prefer. I
              reply within two working days.
            </p>
            <div className="copy-block">
              <span className="eyebrow-loose muted">Email</span>
              <CopyEmail email={site.email} />
            </div>
          </div>
          <div className="card form-card">
            <h2 className="display-md">Send me a message</h2>
            <ContactForm email={site.email} />
          </div>
        </div>
      </section>

      <section className="section inverse">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Elsewhere</span>
            <h2 className="display-lg">Other places to find me</h2>
          </div>
          <div className="rows">
            {channels.map((c) => (
              <a key={c.label} href={c.href} className="row channel">
                <h3 className="display-md">{c.label} →</h3>
                <p className="dek-md">{c.value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
