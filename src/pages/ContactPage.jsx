import { SITE_CONFIG } from '../data/siteConfig';
import { ContactForm } from '../components/ContactForm';

export function ContactPage() {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-intro">
          <p className="eyebrow">Contact</p>
          <h1 id="main-content" tabIndex={-1} className="page-title">
            Developer Support &amp; Inquiries
          </h1>
          <p className="page-subtitle">
            Reach out for app support, store review verification, privacy requests, or engineering
            collaborations.
          </p>
        </div>

        <div className="contact-split">
          <div className="contact-aside">
            <h2 className="section-title">Direct Channels</h2>
            <p className="contact-lead">
              Messages are reviewed regularly. For urgent bug reports, include your device model,
              OS version, and app version.
            </p>

            <dl className="contact-details">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SITE_CONFIG.brand.email}`}>{SITE_CONFIG.brand.email}</a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={SITE_CONFIG.brand.githubUrl} target="_blank" rel="noopener noreferrer">
                    {SITE_CONFIG.brand.githubUrl}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Firebase Project</dt>
                <dd>{SITE_CONFIG.brand.firebaseProjectId}</dd>
              </div>
              <div>
                <dt>AdMob Publisher</dt>
                <dd>
                  <a href="/ads.txt" target="_blank" rel="noopener noreferrer">
                    {SITE_CONFIG.brand.admobPublisherId} (/ads.txt)
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
