export function ProjectIcon({ project, className = "" }) {
  if (project.icon) {
    return (
      <img
        className={className}
        src={project.icon}
        alt={`${project.name} ${project.type}`}
      />
    );
  }

  return (
    <span className={`${className} project-icon-fallback`} aria-hidden="true">
      {project.name.slice(0, 1)}
    </span>
  );
}
