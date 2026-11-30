import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ArrowUpRightIcon } from '../components/Icons';

const CATEGORIES = ['All', 'Mobile Apps', 'Web Tools', 'Open Source'];

export function ProjectsPage({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? SITE_CONFIG.projects
      : SITE_CONFIG.projects.filter((project) => project.category === selectedCategory);

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-intro">
          <p className="eyebrow">Portfolio</p>
          <h1 id="main-content" tabIndex={-1} className="page-title">
            Apps, Utilities &amp; Open Source
          </h1>
          <p className="page-subtitle">
            Every release from {SITE_CONFIG.brand.name} prioritizes low latency, clean visual
            hierarchy, and transparent user privacy.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-group" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const pressed = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setSelectedCategory(category)}
                  className={`filter-pill${pressed ? ' is-active' : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="result-count" aria-live="polite">
            Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        <ul className="projects-grid">
          {visibleProjects.map((project) => (
            <li key={project.id} className="project-card">
              <div className="project-card-top">
                <span className="project-category">{project.category}</span>
                <span className="project-status">{project.status}</span>
              </div>

              <h2 className="project-title">{project.title}</h2>
              <p className="project-platform">{project.platform}</p>
              <p className="project-summary">{project.description}</p>

              <ul className="tag-list">
                {project.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-card-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onSelectProject(project)}
                >
                  Inspect Architecture
                </button>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  Repository <ArrowUpRightIcon />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
