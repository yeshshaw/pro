function ProjectCard({ project }) {
  return (
    <article className="project glass-panel">
      <img src={project.image} alt={project.title} loading="lazy" />
      <div className="card">
        <div className="project-meta">
          <span className="status-chip">{project.status}</span>
          <p className="role-text">{project.role}</p>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-chips">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              Demo
            </a>
          ) : null}
          {project.sourceUrl ? (
            <a href={project.sourceUrl} target="_blank" rel="noreferrer">
              Source
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
