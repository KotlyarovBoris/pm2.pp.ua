import { Link } from "react-router-dom";
import content from "../../data/content.json";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/" className="logo">
          Spring<span>lab.</span>
        </Link>
        <p>{content.footer.description}</p>
        <div className="footer-links">
          {content.footer.links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <small>{content.footer.copyright}</small>
      </div>
    </footer>
  );
}
