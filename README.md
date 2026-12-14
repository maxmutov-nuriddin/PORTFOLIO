# Portfolio Platform

[![CI](https://github.com/maxmutov-nuriddin/PORTFOLIO/actions/workflows/ci.yml/badge.svg)](https://github.com/maxmutov-nuriddin/PORTFOLIO/actions/workflows/ci.yml)

A portfolio web app with a public client view and an admin panel for managing the content (education, experience, skills, portfolio items, messages and users). It talks to a separate REST API and uses token-based sign-in.

The source lives in the [`portfolios/`](portfolios) folder. My current personal website is a separate project: [mvnuriddin.uz](https://mvnuriddin.uz).

## Features

- Sign in / register with a token stored in a cookie; the token is attached to every API request by an axios interceptor
- Role-based screens: `admin` and `client` get the management layout, other users see the client page
- Admin sections: education, experience, skills, portfolio, messages, users
- Account and password settings
- Client page with contact actions (phone, email)
- Global error toasts for failed API calls

## Tech stack

React 18 · TypeScript · Vite · React Router · Zustand (state) · Axios · Ant Design · React-Bootstrap · SCSS

## Getting started

```bash
git clone https://github.com/maxmutov-nuriddin/PORTFOLIO.git
cd PORTFOLIO/portfolios
npm ci
npm run dev
```

Scripts: `npm run dev`, `npm run build` (typecheck + production build), `npm run lint`.

## Project structure

```
portfolios/src/
├── pages/        # admin, user and public screens
├── components/   # layout and section components
├── store/        # Zustand stores (auth, skill, education, ...)
├── server/       # axios instance, token interceptor, error toasts
├── constants/    # shared constants
└── types/        # TypeScript types
```

## Quality

- CI (`.github/workflows/ci.yml`) runs lint and a typecheck + production build on every push and pull request.
- Role checks in the UI only decide which screens to show; real authorization has to be enforced by the API.
- Known gaps: no automated tests yet, and about 15 `react-hooks/exhaustive-deps` lint warnings still to clean up.

## Author

**Nuriddin Maxmutov**, Lead Full-Stack Developer, Tashkent, Uzbekistan
[Portfolio](https://mvnuriddin.uz) · [LinkedIn](https://www.linkedin.com/in/nuriddin-maxmutov-757237379/) · [GitHub](https://github.com/maxmutov-nuriddin)
