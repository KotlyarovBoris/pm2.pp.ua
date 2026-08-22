import { ArrowUpRight, Play, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectIcon } from "./ProjectIcon";
import content from "../../data/content.json";
export function ProjectCard({ project }) {
  return (
    <article
      className="project-card"
      style={{ "--project-accent": project.accent }}
    >
      <div className="project-visual">
        <div className="visual-grid" />
        <div
          className={`phone-frame ${project.screenshots[0] ? "has-screenshot" : ""}`}
        >
          {project.screenshots[0] ? (
            <img
              src={project.screenshots[0]}
              alt={content.projectCard.firstScreenAlt.replace(
                "{name}",
                project.name,
              )}
            />
          ) : (
            <Smartphone size={32} />
          )}
        </div>
        <ProjectIcon project={project} className="visual-icon" />
      </div>
      <div className="project-content">
        <div className="project-heading">
          <div className="project-icon">
            <ProjectIcon project={project} />
          </div>
          <div>
            <span className="eyebrow">
              {project.type === "game"
                ? content.projectPage.gameType
                : content.projectPage.appType}
            </span>
            <h3>{project.name}</h3>
          </div>
        </div>
        <p>{project.longStoryShort}</p>
        <ul>
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature}>
              <span>+</span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="project-actions">
          <Link
            className="button button-primary"
            to={`/projects/${project.slug}`}
          >
            {content.projectCard.details} <ArrowUpRight size={17} />
          </Link>
          <a
            className="button button-ghost"
            href={project.googlePlayUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Play size={15} /> {content.projectCard.download}
          </a>
        </div>
      </div>
    </article>
  );
}
