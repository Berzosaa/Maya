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

Prefix public asset URLs with `import.meta.env.BASE_URL`. Routes use hashes, such as `/Maya/#/work` and `/Maya/#/projects/venus/case-study`, so direct links and refresh work on GitHub Pages.

## Deployment

In the GitHub repository, set **Settings → Pages → Source** to **GitHub Actions**. The workflow deploys on pushes to `main` and can also run manually. The site URL is https://berzosaa.github.io/Maya/.

## Updating the creative archive

Add projects, experiments, and Studio Notes entries in `src/archiveData.ts`. Give each project a stable ID and unique URL slug. Set its status to Exploring, In development, Case study ready, or Archived.

- Add images under `public/images/projects/<project-slug>/` and use paths relative to `public/`. Supply alt text for meaningful images.
- Add a project’s quick-view fields and case-study sections as the work becomes available. Optional empty sections are omitted in production.
- In the development server, open a project and select **Show empty content slots** to preview the template. Quick view and full case study each have their own toggle.
- Add approved portrait and lifestyle images, public contact details, and a résumé PDF in the profile settings in `src/archiveData.ts`.
