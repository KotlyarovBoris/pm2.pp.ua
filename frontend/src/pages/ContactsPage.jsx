import { Code2, Mail, Send } from "lucide-react";
import content from "../data/content.json";
const icons = [Mail, Send, Code2];
export function ContactsPage() {
  return (
    <section className="section page-section">
      <div className="container contact-page">
        <p className="kicker">{content.contacts.kicker}</p>
        <h1>
          {content.contacts.title[0]}
          <br />
          <em>{content.contacts.title[1]}</em>
        </h1>
        <p>{content.contacts.copy}</p>
        <div className="contact-grid">
          {content.contacts.items.map(({ href, label, value }, index) => {
            const Icon = icons[index];
            return (
              <a
                key={href}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noreferrer"}
              >
                <Icon size={22} />
                <span>
                  {label}
                  <small>{value}</small>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
