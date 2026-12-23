# Tanish Yadav portfolio

Open index.html after a build for a local preview, or use Node 22.12+ and npm.

```sh
npm ci
npm run dev
npm run check
npm test
npm run preview
```

React and TypeScript components live in src. Vite serves the development app. scripts/build.mjs pre-renders the initial page and bundles the interactive client with esbuild. Edit src/shell.html and src/App.tsx instead of editing generated index.html. Rebuild after edits.

Edit src/projects.ts for the project index. The build derives repositories.json for the activity endpoint. Run npm test after changing the catalogue. Each project can be opened at #project/ followed by its slug.

For Vercel, use the repository root, npm run build and dist as the output directory. The api directory supplies a Node function for repository activity. Static hosting still shows the portfolio, without recent push dates. No database, API keys, analytics or contact-form storage are required. Email links use the visitor’s mail app.

Before publishing, open each demo signed out, review personal contact and résumé details, and test keyboard navigation, dark mode, touch rotation, printing and narrow viewports. The test suite checks pre-rendering, local assets, filter and hash logic and mocked API behavior. It does not substitute for a browser test.
