import { ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { GitHubIcon } from "./SocialIcons";

export default function Projects() {
  return (
    <section id="projects" className="section-block">
      <div className="section-header">
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>
      </div>

      <div className="container grid-3">
        {projects.map((project) => {
          const githubLink = project.github || profile.social.github;

          return (
            <div key={project.id} className="card project-card">
              <span
                className={`status-badge ${
                  project.status === "upcoming" ? "upcoming" : ""
                }`}
              >
                {project.status}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tags">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline project-btn"
                >
                  <GitHubIcon size={16} />
                  Source Code
                </a>

                {project.liveDemo ? (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary project-btn"
                  >
                    <ExternalLink size={16} />
                    Live Preview
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline project-btn disabled"
                    disabled
                  >
                    <ExternalLink size={16} />
                    Live Preview
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}