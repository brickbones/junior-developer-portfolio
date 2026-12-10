import Link from "next/link";
import { site } from "@/content/site";

export default function Nav() {
  return (
    <header className="nav">
      <nav className="container nav-inner" aria-label="Main">
        <Link href="/" className="nav-brand">
          {site.name}
        </Link>
        <ul className="nav-links">
          <li>
            <Link href="/#work">Work</Link>
          </li>
          <li>
            <Link href="/about">About me</Link>
          </li>
          <li className="hide-sm">
            <Link href="/contact" className="btn-secondary">
              Get in touch
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
