import { SITE_CONFIG } from '../data/siteConfig';
import { ArrowUpRightIcon, BrandLogo } from './Icons';
import { SpaLink } from './SpaLink';

export function Footer({ navigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand-link">
            <BrandLogo />
            <span className="brand-text">
              <strong>{SITE_CONFIG.brand.name}</strong>
              <span className="brand-tag">studio</span>
            </span>
          </div>
          <p className="footer-summary">
            Indie mobile and web software hosted on Firebase ({SITE_CONFIG.brand.firebaseProjectId})
            with verified AdMob publisher integration.
          </p>
        </div>

        <nav aria-label="Footer" className="footer-links-group">
          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-list">
              <li>
                <SpaLink to="/" navigate={navigate}>
                  Overview
                </SpaLink>
              </li>
              <li>
                <SpaLink to="/projects" navigate={navigate}>
                  Projects
                </SpaLink>
              </li>
              <li>
                <SpaLink to="/contact" navigate={navigate}>
                  Contact &amp; Support
                </SpaLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Compliance &amp; Infra</h2>
            <ul className="footer-list">
              <li>
                <SpaLink to="/privacy" navigate={navigate}>
                  Privacy Policy
                </SpaLink>
              </li>
              <li>
                <SpaLink to="/terms" navigate={navigate}>
                  Terms of Service
                </SpaLink>
              </li>
              <li>
                <a href="/ads.txt" target="_blank" rel="noopener noreferrer">
                  ads.txt <ArrowUpRightIcon />
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.brand.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRightIcon />
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {year} {SITE_CONFIG.brand.name}. Built with React &amp; Vite.</p>
        <p className="mono-pill">AdMob ID: {SITE_CONFIG.brand.admobPublisherId}</p>
      </div>
    </footer>
  );
}
