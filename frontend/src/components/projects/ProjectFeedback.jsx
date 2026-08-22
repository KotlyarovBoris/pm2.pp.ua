import content from "../../data/content.json";

function FeedbackCard({ title, text, linkLabel, url, unavailable }) {
  return (
    <article className="feedback-card">
      <h3>{title}</h3>
      <p>
        {text}{" "}
        {url ? (
          <a href={url} target="_blank" rel="noreferrer">
            {linkLabel}
          </a>
        ) : (
          <span className="feedback-unavailable">{unavailable}</span>
        )}
        .
      </p>
    </article>
  );
}

export function ProjectFeedback({ project }) {
  const { feedback } = content.projectPage;
  return (
    <section className="project-feedback" aria-label={feedback.ariaLabel}>
      <FeedbackCard
        title={feedback.bugReportTitle}
        text={feedback.bugReportText}
        linkLabel={feedback.bugReportLinkLabel}
        url={project.bugReportUrl}
        unavailable={feedback.unavailable}
      />
      <FeedbackCard
        title={feedback.featureRequestTitle}
        text={feedback.featureRequestText}
        linkLabel={feedback.featureRequestLinkLabel}
        url={project.featureRequestUrl}
        unavailable={feedback.unavailable}
      />
    </section>
  );
}
