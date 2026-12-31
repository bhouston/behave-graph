# Behave Graph website

The Docusaurus 3 site uses the repository's pnpm workspace. Run these commands from the repository root.

```sh
pnpm install
pnpm --filter @behave-graph/website... build
pnpm --filter @behave-graph/website start
```

Both build and start generate the profile and example pages. The Deploy Web workflow publishes the production build to GitHub Pages on pushes to main.
