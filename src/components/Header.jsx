import { useId, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BrandLogo, GitHubIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';
import { SpaLink } from './SpaLink';

const NAV_ITEMS = [
  { label: 'Overview', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy', to: '/privacy' },
];

export function Header({ currentPath, navigate, resolvedScheme, isSystemDefault, onToggleScheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileMenuId = useId();

  const handleNav = (to) => {
    setMenuOpen(false);
    navigate(to);
  };

  const nextSchemeLabel =
    resolvedScheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="container header-inner">
        <SpaLink to="/" navigate={handleNav} className="brand-link">
          <BrandLogo />
          <span className="brand-text">
            <strong>{SITE_CONFIG.brand.name}</strong>
            <span className="brand-tag">dev</span>
          </span>
        </SpaLink>

        <nav aria-label="Primary" className="desktop-nav">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.to;
              return (
                <li key={item.to}>
                  <SpaLink
                    to={item.to}
                    navigate={handleNav}
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </SpaLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            onClick={onToggleScheme}
            className="icon-button theme-toggle"
            aria-label={`${nextSchemeLabel}${isSystemDefault ? ' (currently following system)' : ''}`}
          >
            {resolvedScheme === 'dark' ? <SunIcon /> : <MoonIcon />}
            <span className="visually-hidden">{nextSchemeLabel}</span>
          </button>

          <a
            href={SITE_CONFIG.brand.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button"
            aria-label="GitHub repository (opens in new tab)"
          >
            <GitHubIcon />
          </a>

          <button
            type="button"
            className="icon-button mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls={mobileMenuId}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      <div id={mobileMenuId} className="mobile-drawer" hidden={!menuOpen}>
        <nav aria-label="Mobile">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.to;
              return (
                <li key={item.to}>
                  <SpaLink
                    to={item.to}
                    navigate={handleNav}
                    className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </SpaLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
