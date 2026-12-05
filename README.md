# Dhruv Parashar — AI Engineer Portfolio

A single-page portfolio for an AI engineer, presented as a cinematic journey through deep space. It brings profile information, skills, selected projects, experience, certifications, and contact details together in one responsive experience.

> **Before publishing:** The portfolio data currently contains sample contact details, social links, project URLs, and career information. Replace these with accurate information in `src/data/portfolio.ts`. The contact form opens the visitor's email app; it does not submit to a server.

## Features

- Space-inspired visual design with animated stars, an orbital skills display, and a scroll-responsive background.
- Intro boot sequence, smooth scrolling, custom cursor effects, and motion-enhanced project and timeline cards.
- Sections for about, skills, projects, experience, certifications, and contact.
- Centralized portfolio content in `src/data/portfolio.ts`.
- Responsive React interface with accessible section navigation and reduced-motion handling.
- Page metadata for search and social previews, plus Person structured data.
- Not-found and error screens.

## Built with

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Framer Motion and Lenis
- Radix UI components and Lucide/React icons

## Getting started

### Prerequisites

- Node.js (use a current LTS release)
- npm

### Install and run

```sh
git clone https://github.com/throwaway099/ready-to-go.git
cd ready-to-go
npm install
npm run dev
```

Open the local URL printed by Vite. The development server is configured by the Lovable TanStack setup.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build. |
| `npm run build:dev` | Create a development-mode build. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |
| `npm run format` | Format the project with Prettier. |
| `npm test` | Run the Vitest test suite once. |
| `npm run test:watch` | Run Vitest in watch mode. |

## Personalizing the portfolio

Edit `src/data/portfolio.ts` to update the profile, biography, education, achievements, skill planets, project cards, work history, certifications, and navigation. Keep the data shapes intact when changing entries; the section components render from these exported objects and arrays.

Update the page title, description, and Person metadata in `src/routes/index.tsx` or the profile data used by it. Global document metadata, fonts, and the not-found and error views are in `src/routes/__root.tsx`.

### Contact behavior

The contact form composes a message and opens a `mailto:` link to the email configured in `profile.email`. Set that value to a monitored address. If you need messages delivered without a visitor's email application, connect the form to a form service or backend.

## Project layout

```
src/
  components/
    sections/    Portfolio sections (about, skills, projects, etc.)
    space/       Shared space visuals, navigation, and effects
  data/
    portfolio.ts Single source of truth for portfolio content
  routes/
    __root.tsx   App shell, document metadata, error and 404 views
    index.tsx    Home page composition and SEO metadata
  styles.css     Global styles and theme
  server.ts      Server entry and error handling
```

## Deployment

This project was created with [Lovable](https://lovable.dev) and can be developed in its editor. Lovable syncs project changes to this GitHub repository. For other hosting providers, use the provider's Vite/TanStack Start deployment instructions and select a runtime compatible with the configured Nitro target.

No application-specific environment variables are required by the current portfolio implementation.

## License

No license is currently specified. Contact the repository owner before redistributing or reusing the project.
