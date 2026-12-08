import Link from "next/link";
import { AIRENE_URL } from "../config";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Borderless Education home">
      <span className="logo-word">
        BORDER<span className="logo-ai">LESS</span>
      </span>
      <span className="logo-sub">EDUCATION</span>
    </Link>
  );
}

// Nav links use "/#anchor" so they work from every page.
export function SiteHeader({ ctaHref, ctaLabel }) {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Logo />
        <nav className="nav-links" aria-label="Main">
          <Link href="/#model">The model</Link>
          <Link href="/#classroom">In class</Link>
          <a href={AIRENE_URL} className="nav-keep">
            AIrene
          </a>
          <Link href="/#owners">For academies</Link>
        </nav>
        <a href={ctaHref} className="btn btn-yellow btn-sm">
          {ctaLabel}
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Logo />
        <p>One teacher. Every student seen.</p>
        <p className="footer-copy">© {new Date().getFullYear()} Borderless Education</p>
      </div>
    </footer>
  );
}
