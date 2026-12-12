import Link from "next/link";
import {NAV, SITE} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <ul className="footer-links" aria-label="Footer">
          {NAV.filter((item) => item.href !== "/").map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <a href={`mailto:${SITE.email}`}>Email</a>
          </li>
          <li>
            <a href={SITE.linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </li>
        </ul>
        <p>
          &copy; {new Date().getFullYear()} {SITE.name}. Site by{" "}
          <a href="https://brianpaintsil.dev" target="_blank" rel="noopener">
            brianpaintsil.dev
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
