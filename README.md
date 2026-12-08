# Maya
Personal UX design portfolio

## Local development

Use Node.js 24 and npm.

- `npm ci` installs dependencies from the lockfile.
- `npm run dev` serves http://localhost:5173/Maya/.
- `npm run build` checks TypeScript and writes the site to `dist/`.
- `npm run preview` serves the build at http://localhost:4173/Maya/.

## Portfolio assets

- Hero photograph: `public/images/hero/`
- Project screenshots: `public/images/projects/<project-slug>/`
- Résumé PDF: `public/resume/`

Prefix public asset URLs with `import.meta.env.BASE_URL`. Routes use hashes, such as `/Maya/#/projects`, so direct links and refresh work on GitHub Pages.

## Deployment

In the GitHub repository, set **Settings → Pages → Source** to **GitHub Actions**. The workflow deploys on pushes to `main` and can also run manually. The site URL is https://berzosaa.github.io/Maya/.
