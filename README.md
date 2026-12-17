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
- `src/components/`: one file per section (Navbar, Hero, Marquee, About, Services, Portfolio, CtaBand, Contact, Footer).
- `src/index.css`: brand colors (black, gold, silver), fonts and animations.
- `public/images/`: web-sized photos and the logo.
- `public/video/`: the looping hero video (`hero.mp4` for desktop, `hero-mobile.mp4` for phones), cut from the uploaded concert clip with no audio.

## To confirm before launch (from the web brief)

- Business email (`CONTACT_EMAIL` in `src/content.js` is a placeholder), phone and domain.
- Founder title, dates and final bio wording with Wilfredo.
- Final list of services.
- Permission to use artist names and photos (Aventura, Romeo Santos, Grupo Vena, D Element).
- The contact form opens the visitor's email app. Swap in a form service or API when one is chosen.
