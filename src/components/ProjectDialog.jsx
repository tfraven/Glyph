import { useEffect, useId, useRef } from 'react';
import { ArrowUpRightIcon, CheckBadgeIcon, CloseIcon } from './Icons';

export function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {project && (
        <div className="dialog-surface">
          <div className="dialog-header">
            <div>
              <p className="eyebrow">{project.category} · {project.platform}</p>
              <h1 id={titleId} className="dialog-title">
                {project.title}
              </h1>
            </div>
            <button
              type="button"
              className="icon-button"
              onClick={onClose}
              aria-label={`Close ${project.title} details`}
            >
              <CloseIcon />
            </button>
          </div>

          <p className="dialog-description">{project.description}</p>

          <div className="dialog-section">
            <h2 className="dialog-subheading">Key Highlights</h2>
            <ul className="highlights-list">
              {project.highlights.map((item) => (
                <li key={item}>
                  <CheckBadgeIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dialog-section">
            <h2 className="dialog-subheading">Technology Stack</h2>
            <ul className="tag-list">
              {project.stack.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="dialog-actions">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View on GitHub <ArrowUpRightIcon />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
