<a id="top"></a>

<div align="center">

<img src="public/favicon.svg" alt="Axel AI logo" width="80" height="80">

<h1>Axel AI</h1>

<p><strong>A calm, editorial landing page that shows what Axel AI does, for creators, teams and builders.</strong></p>

<p>
  <img src="https://img.shields.io/badge/React-19.3.1-181717?style=flat-square&logo=react&logoColor=white" alt="React 19.3.1">
  <img src="https://img.shields.io/badge/Vite-8.4.5-181717?style=flat-square&logo=vite&logoColor=white" alt="Vite 8.4.5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.5-181717?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3.5">
  <img src="https://img.shields.io/badge/JavaScript-ES2024-181717?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript ES2024">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MuhammadTanveerAbbas/Axel-AI-Landing-Page?style=flat-square" alt="License"></a>
</p>

<p>
  <a href="https://axel-ai-landing-page.vercel.app/"><img src="https://img.shields.io/badge/Live_app-0b0b0b?style=for-the-badge&logo=vercel&logoColor=white" alt="Live app"></a>
</p>

<a href="https://axel-ai-landing-page.vercel.app/"><img src="public/og.png" alt="Axel AI: Editorial landing page for an AI assistant" width="100%"></a>

<p>
  <a href="#features"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%23d97706" width="14" height="14" alt=""> Features</a> ·
  <a href="#setup"><img src="https://api.iconify.design/lucide/rocket.svg?color=%232563eb" width="14" height="14" alt=""> Setup</a> ·
  <a href="#structure"><img src="https://api.iconify.design/lucide/folder-tree.svg?color=%230d9488" width="14" height="14" alt=""> Structure</a> ·
  <a href="#case-study"><img src="https://api.iconify.design/lucide/book-open.svg?color=%23dc2626" width="14" height="14" alt=""> Case study</a> ·
  <a href="#learnings"><img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23ca8a04" width="14" height="14" alt=""> Learnings</a>
</p>

</div>

<a id="overview"></a>

## <img src="https://api.iconify.design/lucide/info.svg?color=%232563eb" width="22" height="22" alt=""> Overview

**Problem:** AI products often get cold, technical landing pages that say little about the person using them.

**Solution:** Axel AI is a one-page marketing site that takes a visitor from a plain-language promise to the product tour, the numbers, pricing and an FAQ, in a warm editorial style: paper surfaces, near-black ink, mono annotations and tinted demo plates.

> [!NOTE]
> Status: active development. Last verified on 23 December 2026 at version 1.0.0.

<a id="features"></a>

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23d97706" width="22" height="22" alt=""> Features

| Feature                                                                                                                           | What you can do                     | What you get                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------ |
| <img src="https://api.iconify.design/lucide/layout-panel-top.svg?color=%232563eb" width="14" height="14" alt=""> **Product tour** | Switch between Chat, Video and Plan | Three views of the same demo project, each with its own plate                  |
| <img src="https://api.iconify.design/lucide/message-circle.svg?color=%230d9488" width="14" height="14" alt=""> **Ask Axel**       | Pick a question                     | An answer marked with what it read: the help centre and your project           |
| <img src="https://api.iconify.design/lucide/square-pen.svg?color=%23ea580c" width="14" height="14" alt=""> **Try Axel**           | Type a task or pick an example      | The closest prepared example answer, and a clear error when the field is empty |
| <img src="https://api.iconify.design/lucide/badge-dollar-sign.svg?color=%2316a34a" width="14" height="14" alt=""> **Pricing**     | Toggle monthly or yearly            | All three plans re-price, up to 37% off with yearly billing                    |
| <img src="https://api.iconify.design/lucide/moon.svg?color=%234f46e5" width="14" height="14" alt=""> **Theme**                    | Toggle light or dark                | The choice is saved and applied before first paint, with no flash              |
| <img src="https://api.iconify.design/lucide/menu.svg?color=%230284c7" width="14" height="14" alt=""> **Mobile menu**              | Open the menu on a phone            | A full-screen menu with a focus trap, Escape to close and focus return         |
| <img src="https://api.iconify.design/lucide/scale.svg?color=%23dc2626" width="14" height="14" alt=""> **Legal**                   | Open Privacy or Terms               | A native modal dialog with the full text                                       |

<a id="setup"></a>

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%232563eb" width="22" height="22" alt=""> Setup

**You need:** Node 22 or newer, npm 10 or newer.

```bash
git clone https://github.com/MuhammadTanveerAbbas/Axel-AI-Landing-Page.git
cd Axel-AI-Landing-Page
npm install
npm run dev
```

There are no environment variables. The site is fully static.

Open http://localhost:5173. You should see the Axel AI hero on a black panel, inside a paper frame.

<details>
<summary><strong>All commands</strong></summary>

| Command           | What it does                             |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Starts local development with hot reload |
| `npm run build`   | Creates the production build in `dist/`  |
| `npm run preview` | Serves the production build locally      |
| `npm run lint`    | Runs ESLint over the whole project       |

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

| Problem                                              | Cause                                  | Fix                                                |
| ---------------------------------------------------- | -------------------------------------- | -------------------------------------------------- |
| `Port 5173 is in use, trying another one...`         | Another dev server is already running  | Use the port Vite prints, or stop the other server |
| `npm audit` reports a moderate advisory for `semver` | A transitive dependency of the tooling | Run `npm audit fix`                                |

</details>

<a id="usage"></a>

## <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%23ea580c" width="22" height="22" alt=""> Usage

1. Scroll the page to meet the product: the tour, the demos, the numbers, pricing and the FAQ.
2. Try the controls: the theme toggle in the header, the Chat/Video/Plan tabs, the monthly/yearly switch, the FAQ rows.
3. Type a task in "Try Axel", or pick an example, and read the answer it returns.

<a id="architecture"></a>

## <img src="https://api.iconify.design/lucide/network.svg?color=%230d9488" width="22" height="22" alt=""> Architecture

```mermaid
flowchart LR
    U["Visitor"] --> B["Browser"]
    B --> A["React app, one Vite bundle"]
    A --> C["constants: all content as data"]
    A --> S["index.css: design tokens"]
    A --> L["Lenis: smooth scrolling"]
```

There is no server, no database and no API. Everything runs in the browser.

| Area      | Tool and version                | Role                                          |
| --------- | ------------------------------- | --------------------------------------------- |
| Framework | React 19.3.1                    | Renders the page from local state             |
| Build     | Vite 8.4.5                      | Dev server and production bundle              |
| Styles    | Tailwind CSS 4.3.5              | Tokens and utilities from `src/index.css`     |
| Motion    | Lenis 1.3.32                    | Smooth scrolling that respects reduced motion |
| Language  | JavaScript, ES modules with JSX | No TypeScript in this project                 |

**Security:** there is no user data and no backend. User input never leaves the page, and only the theme choice is stored, in `localStorage`.

<a id="structure"></a>

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%230d9488" width="22" height="22" alt=""> Structure

```text
Axel-AI-Landing-Page/
    public/
        images/
            testimonials/          demo faces used in the app plates
        favicon.svg                the Axel mark as the site icon
        apple-touch-icon.png       home-screen icon for iOS
        og.png                     the 1200x630 social card
        site.webmanifest           installable app metadata
        robots.txt                 crawler rules plus the sitemap link
        sitemap.xml                the one public page
        llms.txt                   short summary for AI tools
        404.html                   standalone not-found page in the same design
    src/
        components/                small reusable pieces
            AppWindow.jsx          paper window frame for app views
            FaqItem.jsx            one accessible FAQ row
            Frame.jsx              decorative paper frame around the viewport
            Icons.jsx              inline SVG icons and the logo mark
            LegalDialog.jsx        native modal for Privacy and Terms
            Marquee.jsx            the platform band
            Meter.jsx              a progress meter
            SectionHeading.jsx     eyebrow, title, lead, optional action
            SegTabs.jsx            segmented pill control
            SmoothScroll.jsx       Lenis page scrolling
        constants/
            index.jsx              all page content as plain data
        sections/                  the page, top to bottom
            Header.jsx             fixed pill header, theme and menu
            Hero.jsx               headline, calls to action, session plate
            Integrations.jsx       the scrolling platform band
            Features.jsx           the "Try Axel" demo form
            Capabilities.jsx       Chat, Video and Plan plates
            UseCases.jsx           creators, teams, builders
            Demo.jsx               the Ask Axel question demo
            Metrics.jsx            every figure explained
            Showcase.jsx           the finished project summary
            HowItWorks.jsx         three steps
            Pricing.jsx            three plans, monthly or yearly
            Security.jsx           three trust points
            Faq.jsx                the FAQ list
            Download.jsx           the closing call to action
            Footer.jsx             columns, legal dialogs, credit
        App.jsx                    section order and the skip link
        index.css                  tokens, base styles, utilities
        main.jsx                   React entry
    index.html                     shell, metadata, JSON-LD, theme script
    vite.config.js                 React plugin and resolve settings
    postcss.config.js              Tailwind PostCSS plugin
    eslint.config.js               ESLint flat config
    package.json                   scripts and dependencies
```

### <img src="https://api.iconify.design/lucide/file-code.svg?color=%232563eb" width="18" height="18" alt=""> Key files

| File                              | What it does                                        | Why it exists                                        | How it connects                     |
| --------------------------------- | --------------------------------------------------- | ---------------------------------------------------- | ----------------------------------- |
| `index.html`                      | Shell, meta tags, Open Graph, JSON-LD, theme script | Crawlers and link previews need it before React runs | Loads `src/main.jsx`                |
| `src/App.jsx`                     | Stacks the sections and the skip link               | One place to see page order                          | Imports every section               |
| `src/constants/index.jsx`         | All page content as plain data                      | Copy changes without touching components             | Read by nearly every section        |
| `src/index.css`                   | Design tokens, base styles, utilities               | One source for color, shape and motion               | Imported by `main.jsx`              |
| `src/components/SmoothScroll.jsx` | Wraps the page in Lenis                             | Smooth scrolling that stays accessible               | Mounted once in `App.jsx`           |
| `public/404.html`                 | Standalone not-found page                           | Vercel serves it for unknown paths                   | Shares the design by hand, no React |
| `vite.config.js`                  | React plugin, resolve settings                      | Dev server and build entry                           | Used by every npm script            |
| `postcss.config.js`               | Tailwind PostCSS plugin                             | Compiles Tailwind v4                                 | Runs inside Vite                    |

<a id="tech-stack"></a>

## <img src="https://api.iconify.design/lucide/layers.svg?color=%230284c7" width="22" height="22" alt=""> Tech stack

| Tool                                                                                                                               | Role                                  |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| <img src="https://api.iconify.design/simple-icons/react.svg?color=%2361dafb" width="18" height="18" alt=""> **React**              | UI from local state, no router needed |
| <img src="https://api.iconify.design/simple-icons/vite.svg?color=%23646cff" width="18" height="18" alt=""> **Vite**                | Dev server and production build       |
| <img src="https://api.iconify.design/simple-icons/tailwindcss.svg?color=%2306b6d4" width="18" height="18" alt=""> **Tailwind CSS** | Tokens and utility classes            |
| <img src="https://api.iconify.design/simple-icons/javascript.svg?color=%23eab308" width="18" height="18" alt=""> **JavaScript**    | Language, ES modules with JSX         |
| <img src="https://api.iconify.design/simple-icons/eslint.svg?color=%234b32c3" width="18" height="18" alt=""> **ESLint**            | Linting for every JS and JSX file     |

<a id="how-it-works"></a>

## <img src="https://api.iconify.design/lucide/workflow.svg?color=%2316a34a" width="22" height="22" alt=""> How it works

1. **Boot:** `index.html` runs a tiny script that applies the saved theme before first paint, then loads `src/main.jsx`.
2. **Mount:** `main.jsx` mounts `App` into `#root`. `App` renders the decorative `Frame`, the skip link, the header, 14 sections and the footer.
3. **Content:** sections map over data in `src/constants/index.jsx`, so one edit changes the copy everywhere it is used.
4. **Style:** Tailwind v4 reads the `@theme` tokens in `src/index.css`; the dark theme overrides the same tokens under `html[data-theme="dark"]`.
5. **Motion:** `SmoothScroll` wraps the page in Lenis. Anchors keep working, and reduced motion users get native scrolling.
6. **Interactions:** tabs, the FAQ, pricing, the demo form and the menu are plain React state. On failure paths (empty input, invalid form) the page shows a message instead of sending anything anywhere.

<a id="case-study"></a>

## <img src="https://api.iconify.design/lucide/book-open.svg?color=%23dc2626" width="22" height="22" alt=""> Case study

**Context:** AI tools are powerful, but many are presented with cold, technical interfaces that fail to connect with creative users. Axel AI needed a landing page that felt human, warm and trustworthy while still communicating capability and depth.

**Problem:** One static page had to present a product that does not exist yet, without inventing customers, numbers or URLs, and stay readable on a phone.

**Constraints:** Static hosting on Vercel, no backend, one page, no TypeScript, no test runner.

**Approach:** An editorial design system (paper, ink, mono annotations, a 28px/14px/12px shape scale), the product UI shown as framed magazine plates, and every piece of copy kept as data.

| Decision           | Chosen                                      | Alternative                                 | Reason                                                    | Cost of this choice                                       |
| ------------------ | ------------------------------------------- | ------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| Content location   | Plain data in `constants/index.jsx`         | Copy inside each section                    | One file to edit, sections stay small                     | The constants file grows                                  |
| Styling            | Tailwind v4 `@theme` tokens                 | Ad-hoc classes per component                | One source for color and shape, dark mode is a token swap | New code must learn the token names                       |
| Legal text         | Native `<dialog>`                           | Custom modal with a hand-written focus trap | Focus trap and Escape come for free                       | Styling is limited to what `dialog` allows                |
| Segmented controls | `aria-pressed` buttons                      | ARIA tabs with arrow keys                   | Simple and honest, no keyboard roving needed              | Not announced as "tabs"                                   |
| Scrollbars         | `scrollbar-width` and `::-webkit-scrollbar` | `overflow: hidden`                          | Scrolling still works with wheel, touch and keyboard      | No visual scroll position cue                             |
| Page state         | Local React state                           | A state library                             | Zero extra dependencies                                   | State resets on reload, except the theme                  |
| Smooth scroll      | Lenis                                       | CSS `scroll-behavior`                       | A richer feel, and reduced motion is honored              | One dependency, and a click during a scroll can be missed |

**Outcome:** The page now works as one verified build: lint and build pass, no console errors, no horizontal overflow at 360, 768, 1024 or 1440 pixels, and every interactive control was exercised in Chromium. No business result has been measured, so none is claimed.

<a id="learnings"></a>

## <img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23ca8a04" width="22" height="22" alt=""> Learnings

| Challenge                                                                     | What I learned                                                        | What I would change                                    |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| Scrollbars were hidden only on the page, so the legal dialog still showed one | Hiding must target every scroll container, not just `html` and `body` | Apply the universal rule from the start                |
| The page claimed "No other numbers are claimed", which was false              | Trust lines are claims too and must be checked against the page       | Write softer, accurate copy                            |
| The Team plan lists all Overdrive features at half the price                  | Demo data drifts: plan copy and prices need one review pass           | Review pricing as a single block                       |
| Shared links had no image, URL or site name                                   | In a Vite SPA, metadata is easy to forget                             | Keep a metadata checklist per page                     |
| No tests exist, so interactions were checked by hand                          | Manual checks do not protect future changes                           | Add component tests for the tabs, the FAQ and the form |

<a id="deployment"></a>

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%230284c7" width="22" height="22" alt=""> Deployment

Deploy to Vercel as a static site. Import the repository, keep the default Vite settings (build `npm run build`, output `dist/`).

Then check:

1. [ ] The page loads and the theme toggle persists after a reload
2. [ ] An unknown path shows the designed 404 page with a 404 status
3. [ ] `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/og.png` respond

<a id="limitations"></a>

## <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%23d97706" width="22" height="22" alt=""> Limitations

1. Axel AI is a demo product. There is no sign-up, and the "Get started" buttons lead back to the top of the page.
2. The Ask Axel answers and the "Try Axel" results come from prepared demo content in `src/constants/index.jsx`, not from a model.
3. Prices and plan limits are demo content and are internally inconsistent: the Team plan includes Overdrive features at a lower price.
4. No automated tests and no typechecking.

<a id="contributing"></a>

## <img src="https://api.iconify.design/lucide/git-pull-request.svg?color=%2316a34a" width="22" height="22" alt=""> Contributing

Make one focused change per pull request and run `npm run lint` and `npm run build` first. Report security problems privately through [the owner's website](https://muhammadtanveerabbas.vercel.app/), not in a public issue.

<a id="license"></a>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%23dc2626" width="22" height="22" alt=""> License

Released under the MIT license. See [LICENSE](LICENSE).

<a id="community"></a>

## <img src="https://api.iconify.design/lucide/users.svg?color=%230d9488" width="22" height="22" alt=""> Community

<a href="https://github.com/MuhammadTanveerAbbas/Axel-AI-Landing-Page"><img src="https://api.iconify.design/lucide/star.svg?color=%23eab308" width="14" height="14" alt=""> Star the repo</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Axel-AI-Landing-Page/issues"><img src="https://api.iconify.design/lucide/message-circle.svg?color=%232563eb" width="14" height="14" alt=""> Feature requests</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Axel-AI-Landing-Page/releases"><img src="https://api.iconify.design/lucide/rocket.svg?color=%23ea580c" width="14" height="14" alt=""> Releases</a> ·
<a href="https://muhammadtanveerabbas.vercel.app/"><img src="https://api.iconify.design/lucide/globe.svg?color=%230d9488" width="14" height="14" alt=""> Website</a> ·
<a href="https://tanveer-resume.netlify.app"><img src="https://api.iconify.design/lucide/file-text.svg?color=%23dc2626" width="14" height="14" alt=""> Resume</a> ·
<a href="https://github.com/MuhammadTanveerAbbas"><img src="https://api.iconify.design/mdi/github.svg?color=%2324292f" width="14" height="14" alt=""> GitHub</a> ·
<a href="https://x.com/m_tanveerabbas"><img src="https://api.iconify.design/simple-icons/x.svg?color=%23000000" width="14" height="14" alt=""> X</a> ·
<a href="https://linkedin.com/in/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/linkedin.svg?color=%230a66c2" width="14" height="14" alt=""> LinkedIn</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Axel-AI-Landing-Page/pulls"><img src="https://api.iconify.design/lucide/code.svg?color=%2316a34a" width="14" height="14" alt=""> Contribute</a>
