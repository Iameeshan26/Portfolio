# Eeshan Dontaraju — Portfolio

React, Vite and TypeScript portfolio with a silver particle portrait, six-axis competency radar, project case studies and résumé.

Node.js 22 is used for production.

- `npm ci` installs dependencies.
- `npm run dev` starts development.
- `npm run typecheck`, `npm run lint` and `npm test` verify the source.
- `npm run build` produces `dist/` with the /portfolio/ base.
- `npm run preview` serves the build for local testing.
- `npx playwright install chromium` and `npm run test:e2e` run browser tests.

GitHub Pages uses the official deployment workflow on main and manual runs. Set the repository Pages source to GitHub Actions. The production URL is https://iameeshan26.github.io/portfolio/.

The previous site is preserved on the remote legacy-portfolio branch. To restore it, revert the replacement commit and select the original gh-pages branch as the Pages source, then allow the restored workflow to build and deploy.
