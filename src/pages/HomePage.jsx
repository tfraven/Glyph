import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ArrowUpRightIcon, CheckBadgeIcon, GitHubIcon } from '../components/Icons';
import { SpaLink } from '../components/SpaLink';
import { ContactForm } from '../components/ContactForm';

const CATEGORIES = ['All', 'Mobile Apps', 'Web Tools', 'Open Source'];

export function HomePage({ navigate, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? SITE_CONFIG.projects
      : SITE_CONFIG.projects.filter((project) => project.category === selectedCategory);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="status-pill">
              <CheckBadgeIcon />
              <span>{SITE_CONFIG.brand.tagline} · AdMob &amp; Firebase Ready</span>
            </p>

            <h1 id="main-content" tabIndex={-1} className="hero-title">
              {SITE_CONFIG.brand.headline}
            </h1>

            <p className="hero-subtitle">{SITE_CONFIG.brand.subheadline}</p>

            <div className="hero-actions">
              <SpaLink to="/projects" navigate={navigate} className="btn btn-primary">
                Explore Projects
              </SpaLink>
              <SpaLink to="/contact" navigate={navigate} className="btn btn-secondary">
                Contact Studio
              </SpaLink>
              <a
                href={SITE_CONFIG.brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <GitHubIcon />
                <span>tfraven/Glyph</span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <aside className="manifest-card" aria-label="Deployment and publisher status">
            <div className="manifest-header">
              <span className="mono-label">glyph.manifest.json</span>
              <span className="live-badge">LIVE</span>
            </div>

            <dl className="manifest-list">
              {SITE_CONFIG.metrics.map((metric) => (
                <div key={metric.label} className="manifest-row">
                  <dt>{metric.label}</dt>
                  <dd>
                    <strong>{metric.value}</strong>
                    <span>{metric.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="manifest-snippet">
              <code>
                google.com, {SITE_CONFIG.brand.admobPublisherId}, DIRECT, f08c47fec0942fa0
              </code>
            </div>

            <div className="manifest-footer">
              <a href="/ads.txt" target="_blank" rel="noopener noreferrer">
                Inspect /ads.txt <ArrowUpRightIcon />
              </a>
              <SpaLink to="/privacy" navigate={navigate}>
                Privacy Policy
              </SpaLink>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2 id="projects-heading" className="section-title">
                Apps &amp; Developer Projects
              </h2>
            </div>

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
          </div>

          <ul className="projects-grid">
            {visibleProjects.map((project) => (
              <li key={project.id} className="project-card scroll-reveal">
                <div className="project-card-top">
                  <span className="project-category">{project.category}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-platform">{project.platform}</p>
                <p className="project-summary">{project.summary}</p>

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
                    Details
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Source <ArrowUpRightIcon />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tinted" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Architecture</p>
              <h2 id="capabilities-heading" className="section-title">
                Built for Speed, Monetization &amp; Store Review
              </h2>
            </div>
          </div>

          <ul className="capabilities-grid">
            {SITE_CONFIG.capabilities.map((cap) => (
              <li key={cap.code} className="capability-card scroll-reveal">
                <span className="capability-code">{cap.code}</span>
                <h3 className="capability-title">{cap.title}</h3>
                <p className="capability-description">{cap.description}</p>
                <ul className="tag-list">
                  {cap.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="home-contact-heading">
        <div className="container contact-split">
          <div className="contact-aside">
            <p className="eyebrow">Get in Touch</p>
            <h2 id="home-contact-heading" className="section-title">
              Support, Feedback &amp; Inquiries
            </h2>
            <p className="contact-lead">
              Need support with a Glyph application, want to report a bug, or verify developer
              publisher details? Reach out directly.
            </p>
            <dl className="contact-details">
              <div>
                <dt>Developer Email</dt>
                <dd>
                  <a href={`mailto:${SITE_CONFIG.brand.email}`}>{SITE_CONFIG.brand.email}</a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={SITE_CONFIG.brand.githubUrl} target="_blank" rel="noopener noreferrer">
                    github.com/{SITE_CONFIG.brand.githubHandle}/Glyph
                  </a>
                </dd>
              </div>
              <div>
                <dt>AdMob Verification</dt>
                <dd>
                  <a href="/ads.txt" target="_blank" rel="noopener noreferrer">
                    /{'ads.txt'} ({SITE_CONFIG.brand.admobPublisherId})
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
