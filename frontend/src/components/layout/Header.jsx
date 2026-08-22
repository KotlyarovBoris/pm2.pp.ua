import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import content from "../../data/content.json";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Spring<span>lab.</span>
        </Link>
        <nav className="nav" aria-label={content.navigation.ariaLabel}>
          {content.navigation.links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="#contacts">
          {content.navigation.contact} <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
