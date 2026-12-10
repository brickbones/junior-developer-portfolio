import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer inverse">
      <div className="container footer-inner">
        <div>
          <p className="display-md">{site.name}</p>
          <p className="muted">
            {site.role} · {site.location}
          </p>
        </div>
        <ul className="footer-links">
          <li>
            <Link href="/contact">Get in touch</Link>
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
          <li>
            <a href={site.linkedin}>LinkedIn</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
