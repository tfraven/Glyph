export const SITE_CONFIG = {
  brand: {
    name: 'Glyph',
    tagline: 'Indie Mobile & Web Studio',
    headline: 'Focused apps, crisp interfaces, and reliable software.',
    subheadline:
      'Glyph designs and ships lightweight mobile applications, developer utilities, and high-speed web experiences—backed by Firebase Hosting, automated GitHub deployments, and AdMob monetization.',
    domain: 'glyph-48c66.web.app',
    email: 'hello@glyph.dev',
    githubUrl: 'https://github.com/tfraven/Glyph',
    githubHandle: 'tfraven',
    firebaseProjectId: 'glyph-48c66',
    admobPublisherId: 'pub-4715061326676029',
    // Set this to a Formspree / Cloud Function / API URL to enable live form POSTs
    contactEndpoint: '',
  },

  metrics: [
    { label: 'Hosting', value: 'Firebase CDN', detail: 'glyph-48c66' },
    { label: 'AdMob', value: 'ads.txt Verified', detail: 'pub-4715061326676029' },
    { label: 'Deployments', value: 'GitHub Actions', detail: 'CI/CD on main & PR' },
  ],

  projects: [
    {
      id: 'glyph-notes',
      title: 'Glyph Notes',
      category: 'Mobile Apps',
      status: 'Production',
      platform: 'Android · AdMob Integrated',
      summary:
        'Distraction-free offline markdown notebook built for rapid capture, instant search, and zero-latency startup.',
      description:
        'Designed around thumb-friendly ergonomics and local-first storage. Includes structured tagging, export to Markdown/PDF, and non-intrusive banner placements compliant with AdMob policies.',
      stack: ['React Native', 'SQLite', 'AdMob SDK', 'TypeScript'],
      highlights: [
        'Sub-200ms cold start with local-first persistence',
        'Verified app-ads / ads.txt publisher configuration',
        'Adaptive light and dark themes matching system UI',
      ],
      repoUrl: 'https://github.com/tfraven/Glyph',
      liveUrl: '/apps/glyph-notes',
    },
    {
      id: 'pulse-timer',
      title: 'Pulse Focus Timer',
      category: 'Mobile Apps',
      status: 'Production',
      platform: 'Android & Web PWA',
      summary:
        'Minimalist interval and deep-work timer featuring subtle haptics, session logs, and clean ambient states.',
      description:
        'Built for developers and students who want an uncluttered Pomodoro and custom interval cadence without subscription bloat or noisy notifications.',
      stack: ['React', 'Web Audio API', 'PWA', 'Firebase'],
      highlights: [
        'Works 100% offline with persistent session history',
        'Respects reduced-motion system accessibility settings',
        'Zero account required to start tracking focus blocks',
      ],
      repoUrl: 'https://github.com/tfraven/Glyph',
      liveUrl: '/apps/pulse-timer',
    },
    {
      id: 'type-scale-lab',
      title: 'TypeScale Lab',
      category: 'Web Tools',
      status: 'Active',
      platform: 'Web Application',
      summary:
        'Interactive fluid typography and CSS clamp() generator with real-time accessibility contrast checks.',
      description:
        'A browser-based utility for frontend engineers to preview modular typographic scales across mobile and desktop viewports and export production-ready CSS custom properties.',
      stack: ['React 19', 'Vite', 'Modern CSS', 'OKLCH'],
      highlights: [
        'Outputs CSS light-dark() and fluid clamp() tokens',
        'WCAG AA/AAA contrast ratio verification in real time',
        'Zero-runtime CSS architecture',
      ],
      repoUrl: 'https://github.com/tfraven/Glyph',
      liveUrl: '/apps/type-scale-lab',
    },
    {
      id: 'firebase-spa-starter',
      title: 'Glyph Web Core',
      category: 'Open Source',
      status: 'Open Source',
      platform: 'GitHub · Firebase Hosting',
      summary:
        'Fast React + Vite developer portal template wired for Firebase Hosting, GitHub Actions previews, and AdMob ads.txt.',
      description:
        'Clean SPA architecture with native <dialog> modals, post-interaction form validation, system-first color-scheme theming, and automated PR preview channels.',
      stack: ['React', 'Vite', 'Firebase Hosting', 'GitHub Actions'],
      highlights: [
        'Automated live deploy on merge & preview channels on PR',
        'Preserves /ads.txt in static public output',
        'Full Privacy Policy & Terms of Service routes for store review',
      ],
      repoUrl: 'https://github.com/tfraven/Glyph',
      liveUrl: 'https://github.com/tfraven/Glyph',
    },
  ],

  capabilities: [
    {
      code: '01',
      title: 'Mobile & Cross-Platform Apps',
      description:
        'Focused Android and web utilities engineered for fast cold starts, offline resilience, and clean store compliance.',
      tags: ['Android', 'PWA', 'Local-First'],
    },
    {
      code: '02',
      title: 'React & Modern Web UI',
      description:
        'Accessible semantic markup, native browser primitives, CSS custom properties, and responsive layouts across every viewport.',
      tags: ['React 19', 'Vite', 'Accessibility'],
    },
    {
      code: '03',
      title: 'AdMob & Store Readiness',
      description:
        'Pre-configured ads.txt verification, transparent privacy disclosures, and policy-compliant ad integration workflows.',
      tags: ['AdMob', 'ads.txt', 'Store Compliance'],
    },
    {
      code: '04',
      title: 'Firebase & GitHub CI/CD',
      description:
        'Automated build pipelines with preview channels on every pull request and instant CDN propagation on merge to main.',
      tags: ['Firebase Hosting', 'GitHub Actions', 'Edge CDN'],
    },
  ],
};
