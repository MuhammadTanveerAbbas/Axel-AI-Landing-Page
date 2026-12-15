# Axel AI - Product Landing Page

A single-page product site for **Axel AI**, a personal AI assistant for creators
and teams. It is built with React, Vite and Tailwind CSS, and it stays readable
and usable from a 360px phone up to a wide desktop.

The look is editorial and warm: paper background, near-black ink, mono
annotations, pill controls and calm tinted demo plates. The product UI is shown
in framed figures, the way a magazine runs plates.

## Stack

| Layer         | Tool                | Version      |
| ------------- | ------------------- | ------------ |
| UI            | React and React DOM | 19           |
| Build         | Vite                | 8            |
| Styling       | Tailwind CSS        | 4            |
| Smooth scroll | Lenis               | 1.3          |
| Linting       | ESLint              | 10           |
| Fonts         | Inter and DM Mono   | Google Fonts |

## Quick start

You need Node 22 or newer.

```bash
npm install
npm run dev
```

Open the URL printed in the terminal, usually `http://localhost:5173`.

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the development server with hot reload |
| `npm run build`   | Builds the production site into `dist/`       |
| `npm run preview` | Serves the production build locally           |
| `npm run lint`    | Runs ESLint over the whole project            |

## Project structure

```text
Axel-AI-Landing-Page/
  index.html            # page shell, meta tags
  vite.config.js
  postcss.config.js
  eslint.config.js
  public/
    favicon.svg         # the Axel mark as the site icon
    images/             # avatars for the demo quotes
  src/
    main.jsx            # React entry
    App.jsx             # page composition and section order
    index.css           # design tokens, base styles, component utilities
    components/         # SectionHeading, SegTabs, Meter, Marquee, FaqItem,
                        # AppWindow, Frame, Icons, LegalDialog, SmoothScroll, ...
    constants/          # all page content as plain data
    sections/           # Header, Footer and the 13 page sections
```

## Page sections

In order:

1. Hero, with the product demo plate and two calls to action
2. Platforms, the scrolling band of the four platforms Axel runs on
3. Try Axel, an interactive task demo with an input and three examples
4. Product tour, three switchable views (Chat, Video, Plan) of one project
5. Who it's for, creators, teams and builders
6. Ask Axel, a chat panel that answers from the help content
7. The numbers, every figure on the page explained
8. The result, a finished project summary with the app screenshot
9. How it works, three steps
10. Pricing, three plans with a monthly and yearly toggle
11. Stories, three customer quotes
12. Security, three points
13. Questions, an accessible FAQ accordion
14. The closing call to action

The Header and Footer sit around them.

## Design system

All color and type tokens live in the `@theme` block in `src/index.css`, with
the dark theme overriding the same tokens under `html[data-theme="dark"]`.

- Surfaces: `page`, `panel`, `panel-2`, `hero`, `hero-ink`
- Text: `ink`, `ink-2`, `ink-3`
- Lines: `line`, `line-2`
- Accent and meaning: `accent` (ink black), `accent-ink`, `accent-soft`,
  `positive`, `danger`
- Demo plate tints: `mint`, `sand`, `lilac`, `peach`

Component utilities are also defined in `src/index.css`:

- Type: `page-title`, `section-title`, `statement`, `lead`, `label-mono`, `num`
- Controls: `btn-main`, `btn-light`, `btn-line`, `menu-pill`, `pill-label`,
  `seg-bold`, `field`
- Layout: `container-page`, `section`
- Product plates: `tone-mint`, `tone-sand`, `meter-bold`, `demo-rise`,
  `marquee-track`, `scrollbar-none`

Shape stays consistent: panels use 28px, items 14px, fields 12px and pills are
fully round. Borders are 1px (1.5px on controls). There is one soft shadow,
`shadow-float`, for the floating header and the demo plates.

## Light and dark

The site opens on the paper theme and can switch to a near-black one:

- The sun and moon button in the header toggles the theme on desktop, and the
  same control sits in the mobile menu.
- The choice is saved in `localStorage` under `axel-theme`, and a small script
  in `index.html` applies it before the first paint so there is no flash.
- The dark theme swaps the same tokens (`html[data-theme="dark"]` in
  `src/index.css`), so every component follows without changes. The hero
  stays dark in both themes, and the tinted demo plates keep their own ink via
  the `tone-*` utilities.

## Responsive behavior

The layout is mobile first and was checked at 320, 360, 390, 768, 1000 and
1280 pixels wide, in both themes:

- Every multi-column block becomes one column on phones.
- The header collapses into a full screen menu at 850px and below, with Escape
  to close, a focus trap and body scroll locked while it is open.
- Below 420px the header shortens its label to "Download" and drops the "AI"
  tag, so the bar fits a 320px screen without overflow.
- On screens under 768px, the main controls (buttons, menu pills, segmented
  tabs, chips) grow to 44px tall for comfortable touch. Inline footer links
  keep spaced targets that meet WCAG 2.2.
- There is no horizontal scrolling at any width, and the legal dialog fits at
  360 wide.

## Scrolling and motion

- Smooth scrolling uses [Lenis](https://github.com/darkroomengineering/lenis)
  through `ReactLenis` in `src/components/SmoothScroll.jsx`. Anchor links keep
  working and land below the fixed header. People who set their system to
  reduce motion get native scrolling instead.
- Scrollbars are hidden on every screen and browser in `src/index.css`
  (`scrollbar-width`, `-ms-overflow-style` and `::-webkit-scrollbar`). Scrolling
  itself still works with the wheel, keyboard, touch and Lenis.
- The platform band pauses on hover. Under `prefers-reduced-motion` all
  animation collapses to a single frame.

## Notes

- Privacy and Terms open as accessible dialogs with full policy text
  (`src/components/LegalDialog.jsx`, copy in `src/constants/index.jsx`). They
  are written for this demo build: no company address or email is invented.
- Contact points to the FAQ, since there is no support address yet.
- There are no social links: without real accounts, a link would be a dead
  `#`, so the footer shows the platform line instead.
- The product UI, plans, quotes and legal copy are demo content for the
  product. No customer logos or metrics are claimed.
- Prices are shown in dollars and plans bill monthly or yearly.
