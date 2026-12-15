<div align="center">
  <img src="public/favicon.svg" alt="Axel AI Icon" width="100" height="100" />
</div>

<div align="center">
  <h1 align="center">Axel AI ✦ Product Landing Page 🌐</h1>
  <p align="center">
    A modern, single-page <strong>AI assistant marketing site</strong> built with editorial warmth and precision to deliver a calm, focused browsing experience.
  </p>
  <div align="center">
    <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black&style=for-the-badge" height="40" alt="React logo" />
    <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white&style=for-the-badge" height="40" alt="Vite logo" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=black&style=for-the-badge" height="40" alt="Tailwind CSS logo" />
    <img src="https://img.shields.io/badge/Lenis-000000?logo=data:image/svg+xml;base64,&logoColor=white&style=for-the-badge" height="40" alt="Lenis logo" />
  </div>
</div>

---

### 🧠 What is it

**Axel AI** is a personal AI assistant for creators and teams. This is its **product landing page**, built with React, Vite and Tailwind CSS. The look is editorial and warm: paper background, near-black ink, mono annotations, pill controls and calm tinted demo plates. The product UI is shown in framed figures, the way a magazine runs plates.

---

### 💡 Why it is

AI tools are powerful but often presented with cold, technical interfaces that fail to connect with creative users. **Axel AI** needed a landing page that felt human, warm and trustworthy while still communicating capability and depth.

---

### ⚙️ The Problem

Most AI product landing pages:
- Feel generic and interchangeable with no distinct visual identity
- Overwhelm visitors with feature lists instead of showing the product in action
- Lack responsive polish across the full range of device sizes
- Ignore accessibility and motion preferences

---

### 🧩 The Solution

**Axel AI Landing Page** delivers:
- ✦ **Editorial design system** with paper and near-black ink tokens, tinted demo plates and a consistent 28px / 14px / 12px shape scale
- 🖥️ **Live product demos** shown in framed app windows across Chat, Video and Plan views
- 📱 **Mobile first layout** checked at 320, 360, 390, 768, 1000 and 1280 pixels wide
- 🌙 **Light and dark themes** toggled in the header, persisted in localStorage with no flash on load
- ♿ **Accessible interactions** including a focus trap in the mobile menu, WCAG 2.2 touch targets and reduced motion support
- 🔒 **Privacy and Terms dialogs** with full policy text, no invented company details

---

### 🚀 Result

A complete, polished marketing experience that:
- Presents Axel AI across 14 page sections from Hero to a closing call to action
- Communicates pricing, use cases, metrics, security and an FAQ in one scroll
- Runs smoothly on every screen size with Lenis smooth scrolling and hidden scrollbars
- Switches between light and dark themes without a single component change

---

### 🛠️ Technology Used

**Frontend:** React 19, Vite 8, Tailwind CSS 4  
**Smooth scroll:** Lenis 1.3  
**Fonts:** Inter and DM Mono via Google Fonts  
**Linting:** ESLint 10, Prettier  
**Deployment:** Vercel / Netlify

---

### 📁 Project Structure

```text
Axel-AI-Landing-Page/
  index.html                  # page shell and meta tags
  vite.config.js
  postcss.config.js
  eslint.config.js
  public/
    favicon.svg               # the Axel mark as the site icon
    images/                   # avatars for the testimonial quotes
  src/
    main.jsx                  # React entry point
    App.jsx                   # page composition and section order
    index.css                 # design tokens, base styles, component utilities
    components/               # SectionHeading, SegTabs, Meter, Marquee, FaqItem,
                              # AppWindow, Frame, Icons, LegalDialog, SmoothScroll
    constants/                # all page content as plain data
    sections/                 # Header, Footer and the 14 page sections
```

---

### 📄 Page Sections

In order:

1. **Hero** with the product demo plate and two calls to action
2. **Integrations** scrolling band of the platforms Axel runs on
3. **Features** key product capabilities at a glance
4. **Capabilities** interactive task demo with an input and examples
5. **Use Cases** creators, teams and builders
6. **Demo** a chat panel that answers from the help content
7. **Metrics** every figure on the page explained
8. **Showcase** a finished project summary with the app screenshot
9. **How It Works** three steps
10. **Pricing** three plans with a monthly and yearly toggle
11. **Testimonials** three customer quotes
12. **Security** three trust points
13. **FAQ** an accessible accordion
14. **Download** the closing call to action

---

### ⚡ Getting Started

You need Node 22 or newer.

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadtanveerabbas/axel-ai-landing-page.git
   cd axel-ai-landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Access the app**  
   Visit **[http://localhost:5173](http://localhost:5173)** in your browser.

---

### 📜 Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint over the whole project |

---

### 🎨 Design System

All color and type tokens live in the `@theme` block in `src/index.css`, with the dark theme overriding the same tokens under `html[data-theme="dark"]`.

- **Surfaces:** `page`, `panel`, `panel-2`, `hero`, `hero-ink`
- **Text:** `ink`, `ink-2`, `ink-3`
- **Lines:** `line`, `line-2`
- **Accent:** `accent`, `accent-ink`, `accent-soft`, `positive`, `danger`
- **Demo tints:** `mint`, `sand`, `lilac`, `peach`

---

### 📜 License

Licensed under the **MIT License** open for personal, educational, and commercial use.

---

<div align="center">
Designed and Developed with ✦ by <strong>Muhammad Tanveer Abbas</strong> 🌟
</div>
