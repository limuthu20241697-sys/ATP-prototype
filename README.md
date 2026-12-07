# Void

A website for Void, a platform for finding and booking live events in Sri Lanka.

## What we're using

- React for the pages and components
- React Router to pick the page for each address
- Vite to run it locally and build it for the web
- Plain CSS for the styling (`src/styles/`)

## How to run it

You need Node.js. The first time, install the packages:

```
npm install
```

Then start it and open the address it prints (usually `http://localhost:5173`):

```
npm run dev
```

`npm run build` makes the finished site in `dist/`, the same way Vercel does.

## Where things are

| What | File |
| --- | --- |
| Which page shows for which address | `src/App.jsx` |
| Nav, footer, pop-ups (Part 1) | `src/components/Nav.jsx`, `Footer.jsx`, `InfoModal.jsx` |
| Hero, Hot right now slider, 3D venue view (Part 2) | `src/components/Hero.jsx`, `HotSlider.jsx`, `VenueView.jsx` |
| Marquee strips, mouse light and magnetic buttons, sign-up page (Part 3) | `src/components/Marquee.jsx`, `PageEffects.jsx`, `src/pages/Signup.jsx` |
| Event data, event list and filters, events and venues pages (Part 4) | `src/data/events.js`, `src/components/EventList.jsx`, `src/pages/Events.jsx`, `Venues.jsx` |
| Why Void, How it works, Team, waitlist, scroll-in effect (Part 5) | `src/components/Why.jsx`, `HowItWorks.jsx`, `Team.jsx`, `Newsletter.jsx`, `PageEffects.jsx` |
| Photos, logo, icons | `public/assets/` |

To add an event, add one line to `src/data/events.js`. It shows up everywhere on the site.

## Team

Menula De Pinto, Hansadi, Ranuga Fernando, Limuthu Liyanage and Ravini Nethra. Each of us builds one part of the site on our own branch and merges it into `main`.
