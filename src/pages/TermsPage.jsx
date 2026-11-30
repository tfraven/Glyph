import { SITE_CONFIG } from '../data/siteConfig';
import { SpaLink } from '../components/SpaLink';

export function TermsPage({ navigate }) {
  return (
    <article className="section page-section legal-page">
      <div className="container legal-container">
        <p className="eyebrow">Legal &amp; Compliance</p>
        <h1 id="main-content" tabIndex={-1} className="page-title">
          Terms of Service
        </h1>
        <p className="legal-meta">
          Effective Date: November 30, 2026 · {SITE_CONFIG.brand.name}
        </p>

        <section className="legal-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing this website or using applications published by {SITE_CONFIG.brand.name},
            you agree to these Terms of Service and our{' '}
            <SpaLink to="/privacy" navigate={navigate}>
              Privacy Policy
            </SpaLink>
            .
          </p>
        </section>

        <section className="legal-section">
          <h2>2. License &amp; Permitted Use</h2>
          <p>
            Open-source repositories linked on our GitHub account remain governed by their
            respective open-source licenses. Compiled mobile applications and proprietary assets are
            licensed for personal, non-commercial use unless otherwise specified.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Third-Party Services</h2>
          <p>
            Our applications and website integrate third-party infrastructure including Firebase
            Hosting and Google AdMob. Use of those services is also subject to their respective
            terms and policies.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. Disclaimer &amp; Contact</h2>
          <p>
            Software is provided &ldquo;as is&rdquo; without warranties of any kind, to the fullest
            extent permitted by applicable law. For questions regarding these terms, contact{' '}
            <a href={`mailto:${SITE_CONFIG.brand.email}`}>{SITE_CONFIG.brand.email}</a>.
          </p>
        </section>
      </div>
    </article>
  );
}
