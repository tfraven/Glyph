# Glyph

Indie mobile & web developer website built with React and Vite, configured for Firebase Hosting (`glyph-48c66`), GitHub Actions CI/CD, and Google AdMob (`public/ads.txt`).

## Local Development

```sh
npm install
npm run dev
```

## Production Build

```sh
npm run build
```

Vite outputs the production bundle to `dist/` and copies `public/ads.txt` to `dist/ads.txt` automatically.

## Customization

- Update developer profile, projects, email, and optional contact endpoint in `src/data/siteConfig.js`.
- Keep `public/ads.txt` (and add `public/app-ads.txt` if required by AdMob for mobile app verification) inside `public/` so it is served at the site root.
