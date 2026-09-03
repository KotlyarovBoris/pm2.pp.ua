import { ArrowLeft, Check, Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ScreenshotSlider } from "../components/projects/ScreenshotSlider";
import { ProjectIcon } from "../components/projects/ProjectIcon";
import { ProjectFeedback } from "../components/projects/ProjectFeedback";
import { YoutubeEmbed } from "../components/projects/YoutubeEmbed";
import { projects } from "../data/apps";
import content from "../data/content.json";

function ProjectNotFound() {
  return (
    <section className="section page-section">
      <div className="container">
        <h1>{content.projectPage.notFound}</h1>
        <Link className="text-link" to="/">
          {content.projectPage.backHome}
        </Link>
      </div>
    </section>
  );
}

function ProjectInfo({ project }) {
  return (
    <div className="detail-copy">
      <p className="kicker">
        {project.type === "game"
          ? content.projectPage.gameType
          : content.projectPage.appType}{" "}
        / {content.projectPage.android}
      </p>
      <h1>{project.name}</h1>
      <p className="detail-tagline">{project.longStoryShort}</p>
      <ul>
        {project.features.map((feature) => (
          <li key={feature}>
            <Check size={17} /> {feature}
          </li>
        ))}
      </ul>
      <div className="project-actions">
        <a
          className="button button-primary button-large"
          href={project.googlePlayUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Download size={17} /> {content.projectPage.install}
        </a>
        <YoutubeEmbed project={project} content={content} />
      </div>
    </div>
  );
}

function ProjectDescription({ project }) {
  return (
    <section className="detail-description">
      <div className="detail-description-heading">
        <p className="kicker">{content.projectPage.aboutKicker}</p>
        <h2>
          {project.slogan.p1}
          <br />
          <em>{project.slogan.p2}</em>
        </h2>
      </div>
      <div className="detail-description-copy">
        <p>{project.description}</p>
      </div>
    </section>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <ProjectNotFound />;
  return (
    <section className="section page-section">
      <div className="container">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> {content.projectPage.backProjects}
        </Link>
        {project.banner && (
          <div className="project-banner">
            <img src={project.banner} alt={`${project.name} banner`} />
          </div>
        )}
        <div
          className="project-detail"
          style={{ "--project-accent": project.accent }}
        >
          <div className="detail-visual">
            <ProjectIcon project={project} />
            <span>{project.name}</span>
          </div>
          <ProjectInfo project={project} />
          <ScreenshotSlider project={project} />
        </div>
        <ProjectDescription project={project} />
        <ProjectFeedback project={project} />
      </div>
    </section>
  );
}
