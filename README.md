# Gagan — Full-Stack Software Engineer Portfolio

Personal portfolio website for **Gagan**, a B.Tech Computer Science and Engineering undergraduate at Lovely Professional University focusing on full-stack web engineering, C++ / DSA problem-solving, and automated cloud infrastructure.

---

## Highlights & Architecture

- **Interactive Coding Workbench Hero (`HeroVisual` + `HeroTopologyCanvas`)**
  - Switchable live code & runtime execution stage spanning **C++20 / DSA**, **Next.js 15 Full-Stack APIs**, and **Terraform / AWS EC2 DevOps**.
  - Cursor-reactive 3D tilt, specular obsidian glass surface, and HiDPI HTML5 Canvas circuit/data-packet topology backdrop.
  - Sequential simulated run console with replay (`RUN`) and `prefers-reduced-motion` support.
- **Editorial Motion & Typography**
  - Built around an obsidian (`#0e0e0d`), warm ivory (`#f5f3ee`), brushed champagne (`#b8b2a6`), and electric cobalt (`#1f5eff`) palette using locally hosted `Plus Jakarta Sans`, `Instrument Serif`, and `JetBrains Mono`.
  - Smooth scrolling (`lenis`), scroll-linked reveals (`gsap` + `ScrollTrigger`), shared-element transitions (`framer-motion`), and a pointer-aware `CustomCursor` + `MagneticButton`.
- **Structured Portfolio Content (`src/data/portfolio.js`)**
  - Engineering profile, Vyloo Technologies internship & DSA milestones (`5★ C++` on HackerRank, `200+` DSA problems), categorized skill blueprints, full-stack & DevOps projects (*Medical Emergency Portal*, *Portfolio Website*), education, and certifications.
- **Contact API (`src/app/api/contact/route.js`)**
  - Zod schema validation, per-client rate limiting (5 requests / 60s), honeypot spam filtering, optional Resend email delivery, and temporary JSONL inquiry logging fallback.
- **Automated Resume PDF Generation (`scripts/generate-resume.mjs`)**
  - Generates `public/Gagan-Resume.pdf` programmatically using `pdf-lib`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework & Runtime | Next.js 16 (App Router, Turbopack), React 19, JavaScript (ES6+), Node.js |
| Styling & Typography | Tailwind CSS v4, `next/font/local` (Plus Jakarta Sans, Instrument Serif, JetBrains Mono) |
| Motion & Visuals | Framer Motion, GSAP (`ScrollTrigger`), Lenis, HTML5 Canvas 2D, Lucide React |
| Backend & Validation | Next.js Route Handlers, Zod, Resend REST API (optional) |
| Tooling & Utilities | ESLint (`eslint-config-next`), `pdf-lib` |

---

## Project Structure

```text
├── public/
│   ├── fonts/                     # Local Plus Jakarta Sans, Instrument Serif, JetBrains Mono TTFs
│   ├── images/                    # Editorial architectural section visuals
│   └── Gagan-Resume.pdf           # Generated downloadable resume PDF
├── scripts/
│   └── generate-resume.mjs        # Generates public/Gagan-Resume.pdf via pdf-lib
├── src/
│   ├── app/
│   │   ├── api/contact/route.js   # Validated contact submission endpoint
│   │   ├── globals.css            # Theme tokens, marquee keyframes, scrollbar & grain styles
│   │   ├── layout.jsx             # Root layout, local fonts, metadata, SmoothScrollProvider
│   │   └── page.jsx               # Main portfolio page composition
│   ├── components/
│   │   ├── HeroSection.jsx        # Editorial hero grid & parallax wrapper
│   │   ├── HeroVisual.jsx         # Interactive 3D-tilting coding workbench
│   │   ├── HeroTopologyCanvas.jsx # Animated circuit & signal-packet backdrop
│   │   ├── AboutSection.jsx       # Engineering profile & highlights
│   │   ├── AboutSystemsStage.jsx  # Interactive Full-Stack × Cloud topology & CI/CD stage
│   │   ├── ExperienceSection.jsx  # Vyloo Technologies internship & DSA showcase
│   │   ├── VylooShowcaseStage.jsx # Interactive module profiler & Git workflow graph
│   │   ├── AlgoShowcaseStage.jsx  # Interactive graph pathfinder & 200-cell DSA matrix
│   │   ├── ExpertiseSection.jsx   # Categorized technical stack & blueprints
│   │   ├── ProjectsSection.jsx    # Engineering projects deep-dive
│   │   ├── EducationAndCertSection.jsx
│   │   ├── ContactSection.jsx     # Interactive contact form & copy-to-clipboard actions
│   │   ├── Navbar.jsx             # Section-aware adaptive navigation bar
│   │   ├── Preloader.jsx          # Opening progress curtain
│   │   ├── CustomCursor.jsx       # Context-aware pointer ring
│   │   └── SmoothScrollProvider.jsx
│   ├── data/
│   │   ├── portfolio.js           # Central portfolio copy, skills, projects & credentials
│   │   ├── heroWorkbench.js       # Tokenized code snippets & runtime logs for HeroVisual
│   │   ├── aboutSystems.js        # Systems stack & CI/CD stage specs
│   │   ├── algoShowcase.js        # Weighted graph solver & DSA pattern matrix data
│   │   └── vylooShowcase.js       # Module profiler & Git branch workflow data
│   └── lib/
│       └── useClientMedia.js      # Hydration-safe media query & client hooks
├── jsconfig.json
├── next.config.mjs
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node.js 24)
- npm

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js Turbopack development server on port 3000 |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the codebase |
| `node scripts/generate-resume.mjs` | Regenerate `public/Gagan-Resume.pdf` |

---

## Environment Variables (Optional)

By default, `POST /api/contact` validates submissions and logs them to `os.tmpdir()/gagan-portfolio-inquiries.jsonl`. To forward contact form submissions via [Resend](https://resend.com), add `.env.local`:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```
