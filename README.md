# Meed Market

A React storefront built with Vite, React Router, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

## Available scripts

- `npm run dev` starts the local development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.

## Project structure

```text
src/
  app/          Application composition, routes, and providers
  assets/       Static images and fonts
  features/     Domain-based modules (home, catalog, cart, checkout, account)
  shared/       Reusable UI, utilities, and global styles
  main.jsx      Application entry point
```

Each source folder has a `README.md` describing its responsibility. Keep
feature-specific code inside its feature; move code into `shared/` only when it
is genuinely reusable across features. The empty feature folders are
placeholders for future modules and should receive code when those features are
implemented.
