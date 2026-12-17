# WM Music Entertainment website

Bilingual (EN/ES) landing page for WM Music Entertainment Corp. Built with Vite, React and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where things live

- `src/content.js`: all copy in English and Spanish, the artist list, the gallery and the contact email.
- `src/pages/`: one file per route: Home (`/`), About (`/about`), Services (`/services`), Portfolio (`/portfolio`), Contact (`/contact`) and a 404 page.
- `src/components/`: the sections the pages are built from (Navbar, Hero, Marquee, About, Services, Portfolio, VideoGrid, CtaBand, Contact, Footer, PageHeader).
- `src/i18n.jsx`: the EN/ES language context (`useLang()`).
- `src/index.css`: brand colors (black, gold, silver), fonts and animations.
- `public/images/`: web-sized photos and the logo.
- `public/video/portfolio/`: the portfolio clips and their poster images. Add or reorder them in `videos` in `src/content.js`.
- `public/video/hero/`: the short, muted clips the hero crossfades between (desktop and `-mobile` versions, plus posters). Add, remove or reorder them in `heroClips` in `src/content.js`.

## To confirm before launch (from the web brief)

- Business email (`CONTACT_EMAIL` in `src/content.js` is a placeholder), phone and domain.
- Founder title, dates and final bio wording with Wilfredo.
- Final list of services.
- Permission to use artist names and photos (Aventura, Romeo Santos, Grupo Vena, D Element).
- The contact form opens the visitor's email app. Swap in a form service or API when one is chosen.

## Hosting note

The site uses client-side routing (React Router). Whatever hosts it must serve `index.html` for every path, for example a rewrite of `/*` to `/index.html` on Render static sites.
