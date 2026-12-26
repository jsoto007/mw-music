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
- `src/i18n.jsx`: the EN/ES language context (`useLang()`). The language comes from the URL (`/es/...` is Spanish); see SEO below.
- `src/index.css`: brand colors (light silver backgrounds, black text, gold accents from the logo), fonts and animations.
- `public/images/`: web-sized photos and the logo.
- `public/video/portfolio/`: the portfolio clips and their poster images. Add or reorder them in `videos` in `src/content.js`.
- `public/video/hero/`: the short, muted clips the hero crossfades between (desktop and `-mobile` versions, plus posters). Add, remove or reorder them in `heroClips` in `src/content.js`.

## To confirm before launch (from the web brief)

- Business email (`CONTACT_EMAIL` in `src/content.js` is a placeholder), phone and domain.
- Founder title, dates and final bio wording with Wilfredo.
- Final list of services.
- Permission to use artist names and photos (Aventura, Romeo Santos, Grupo Vena, D Element).
- The contact form opens the visitor's email app. Swap in a form service or API when one is chosen.

## Deploying on Netlify

`netlify.toml` has everything Netlify needs: it builds with `npm run build`, publishes `dist/` and sets cache headers.

1. In Netlify, choose **Add new site → Import an existing project** and pick this repo. The settings come from `netlify.toml`.
2. Once the domain is connected and set as primary, redeploy so canonical links and the sitemap use it (see SEO below).

## Quote form (Netlify Forms)

The contact form posts to Netlify Forms as `quote-request`. A hidden static copy of the form in `index.html` lets Netlify detect it at deploy time, so keep its fields in sync with `src/components/Contact.jsx`. Submissions include the visitor's language (`en` or `es`), and a honeypot field filters out bots.

After the first deploy:
- Turn on form detection under **Site configuration → Forms** if it's off.
- Add an email notification under **Forms → Form notifications** so each request is emailed to the business address.

Locally (`npm run dev`) there's no Netlify, so sending shows the error message with the email link. Use `netlify dev` to test the real flow.

## SEO and AI search

- `npm run build` writes each page as finished HTML in both languages (`scripts/prerender.mjs`), because most AI crawlers don't run JavaScript. React then attaches to that HTML in the browser.
- English lives at `/about`, Spanish at `/es/about`. Visitors with a Spanish device are sent from the English address to the Spanish one (script at the top of `index.html`). Pages under `/es` always stay in Spanish.
- `src/seo.js` builds each page's title, description, canonical and language links, Open Graph tags and structured data. The copy comes from `pageMeta` and `faq` in `src/content.js`.
- The build also writes `sitemap.xml`, `robots.txt` (open to all crawlers), `llms.txt` and a real `404.html`.
- New page: add the route to `src/App.jsx` and `src/paths.js`, and its title and description to `pageMeta`.
- The site address comes from Netlify's primary domain on Netlify builds. For builds made elsewhere, set `SITE_URL` or change the default in `vite.config.js`.

## License

Proprietary. This is a prototype prepared for sale: the code and design belong to the owner named in
[LICENSE](LICENSE) and may not be used, hosted or copied without written authorization. The footer
shows the same notice on every page (owner name in `PROTOTYPE_OWNER` in `src/content.js`).

## Scroll performance

- Lenis eases wheel and trackpad scrolling; touch scrolling stays native (`src/smoothScroll.js`).
- The hero shrink animates only `transform` and `opacity` (no `clip-path`, no CSS filters on video), reads layout only on resize, and updates inside Lenis's frame.
- Hidden videos are paused, blend modes and film grain are desktop-only, and the navbar has no backdrop blur on phones.
