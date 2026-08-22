import {
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Wifi,
} from "lucide-react";
import { ContactsPage } from "./ContactsPage";
import { FeatureGrid } from "../components/home/FeatureGrid";
import { ProjectCard } from "../components/projects/ProjectCard";
import { projects } from "../data/apps";
import content from "../data/content.json";
export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="kicker">
            <Sparkles size={15} /> {content.home.brand}
          </p>
          <h1>
            {content.home.heroTitle[0]}
            <br />
            <em>{content.home.heroTitle[1]}</em>
          </h1>
          <p className="hero-copy">{content.home.heroCopy}</p>
          <a href="#apps" className="button button-primary button-large">
            {content.home.heroButton} <ArrowDown size={18} />
          </a>
          <div className="hero-signals">
            <span>
              <Wifi size={16} /> {content.home.signals[0]}
            </span>
            <span>
              <ShieldCheck size={16} /> {content.home.signals[1]}
            </span>
            <span>
              <Sparkles size={16} /> {content.home.signals[2]}
            </span>
          </div>
        </div>
      </section>
      <section className="section intro">
        <div className="container">
          <div className="section-heading">
            <p className="kicker">{content.home.approachKicker}</p>
            <h2>
              {content.home.approachTitle[0]}
              <br />
              <em>{content.home.approachTitle[1]}</em>
            </h2>
            <p>{content.home.approachCopy}</p>
          </div>
          <FeatureGrid />
        </div>
      </section>
      <section className="section projects-preview" id="apps">
        <div className="container">
          <div className="section-topline">
            <div>
              <p className="kicker">{content.home.appsKicker}</p>
              <h2>{content.home.appsTitle}</h2>
            </div>
            <a href="#apps" className="text-link">
              {content.home.allProjects} <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="project-list">
            {projects
              .filter((project) => project.type === "app")
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </div>
        </div>
      </section>
      <section className="section projects-preview" id="games">
        <div className="container">
          <div className="section-topline">
            <div>
              <p className="kicker">{content.home.gamesKicker}</p>
              <h2>{content.home.gamesTitle}</h2>
            </div>
          </div>
          <div className="project-list">
            {projects
              .filter((project) => project.type === "game")
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </div>
        </div>
      </section>
      <section id="contacts">
        <ContactsPage />
      </section>
    </>
  );
}
