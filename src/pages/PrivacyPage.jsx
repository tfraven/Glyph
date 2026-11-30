import { SITE_CONFIG } from '../data/siteConfig';
import { SpaLink } from '../components/SpaLink';

export function PrivacyPage({ navigate }) {
  return (
    <article className="section page-section legal-page">
      <div className="container legal-container">
        <p className="eyebrow">Legal &amp; Compliance</p>
        <h1 id="main-content" tabIndex={-1} className="page-title">
          Privacy Policy
        </h1>
        <p className="legal-meta">
          Effective Date: November 30, 2026 · Publisher: {SITE_CONFIG.brand.name} (
          {SITE_CONFIG.brand.admobPublisherId})
        </p>

        <section className="legal-section">
          <h2>1. Overview</h2>
          <p>
            This Privacy Policy explains how {SITE_CONFIG.brand.name} handles information across our
            developer website and mobile applications. We aim to collect the minimum data needed
            to deliver fast, reliable software.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Advertising &amp; Google AdMob</h2>
          <p>
            Our mobile applications may display advertisements served through Google AdMob
            (Publisher ID: <code>{SITE_CONFIG.brand.admobPublisherId}</code>). AdMob and its
            certified mediation partners may use device identifiers (such as Google Advertising ID
            or Apple IDFA where permitted), approximate location derived from IP address, and
            diagnostic interaction data to serve and measure ads.
          </p>
          <p>
            You can manage or opt out of personalized advertising at any time through your device
            privacy settings (Android: <em>Settings &gt; Privacy &gt; Ads</em>; iOS:{' '}
            <em>Settings &gt; Privacy &amp; Security &gt; Tracking</em>) or via{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ad Settings
            </a>
            .
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Hosting &amp; Diagnostics</h2>
          <p>
            This website is hosted on Google Firebase Hosting (project{' '}
            <code>{SITE_CONFIG.brand.firebaseProjectId}</code>). Standard server request logs
            (such as IP address, browser user-agent, and timestamps) may be processed temporarily
            by Firebase infrastructure for security, abuse prevention, and CDN delivery.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. Contact Information</h2>
          <p>
            If you submit an inquiry via our{' '}
            <SpaLink to="/contact" navigate={navigate}>
              Contact page
            </SpaLink>{' '}
            or email{' '}
            <a href={`mailto:${SITE_CONFIG.brand.email}`}>{SITE_CONFIG.brand.email}</a>, we use
            your provided name, email address, and message solely to respond to your request.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Children&apos;s Privacy</h2>
          <p>
            Unless explicitly noted for a specific application, our software is not directed at
            children under the age of 13 (or the applicable age of digital consent in your region),
            and we do not knowingly collect personal information from children.
          </p>
        </section>
      </div>
    </article>
  );
}
