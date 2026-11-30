# Satya's Portfolio

A minimalist, high-performance personal portfolio website built with **React**, **TypeScript**, and **Tailwind CSS**, designed according to the specifications in [`design.md`](./design.md).

---

## 🎨 Design Tokens & Aesthetic

| Token | Hex Value | Role & Usage |
|---|---|---|
| **Primary** | `#1A1C1E` | Main body text, headings, buttons, and prominent typography |
| **Accent** | `#bababa` | Separator lines, skeleton loading animations, muted captions & borders |
| **Highlight** | `#ff0000` | Hover states, active indicator dot, important badges & accent tags |
| **Typography** | `Artific Regular` (fallback to system geometric sans) | Base font size: 16px |
| **Layout** | Max Width: `680px` | Centered with balanced side whitespace for an editorial aesthetic |

---

## 📐 Section Flow (Strictly as specified in `design.md`)

1. **Profile & About**:
   - Profile Photo on the left with subtle hover zoom and active status badge.
   - On its right: Name (**Satya**), headline, bio, location pill, and interactive 1-click **Copy Email** (`sa7ya.30@gmail.com`) + social links (GitHub, LinkedIn, Twitter/X).
2. **Tech Stack**:
   - Crisp SVG logos for core stack: TypeScript, React, Next.js, Tailwind CSS, Python, Node.js, PostgreSQL, MongoDB, Redis, Docker, Git, AWS, GraphQL, and Figma.
   - Category filtering (All, Frontend, Backend, Database, DevOps) with red highlight hover borders.
3. **Experience**:
   - Company logo badge, company name, role/position, dates, key impact bullet points, and tech stack tags.
4. **Projects (Box-Structured)**:
   - Box structured cards with preview mockup images on top, title, external demo/GitHub links, description below, and tech tags.
   - Smooth skeleton loading shimmer with `#bababa` accent while images load.
   - **Interactive Case-Study Modal** (inspired by Matthew Chudnovski / *yevtam*): Clicking any project card opens a focused overlay displaying architectural breakdown, operational metrics, and technical deliverables.
5. **Education**:
   - Institution name, badge seal, course/degree, start & end dates, and CGPA / percentage badge.
6. **Hobbies**:
   - A simple, clean, minimalist list of personal hobbies and interests.
7. **Interactive Floating Dock** (inspired by `pin/351210470969468131` & Matthew Chudnovski):
   - Frosted glass floating navigation dock with live active section indicator (`#ff0000` dot), numeric keyboard shortcuts (`1-6`), sound toggle, quick email copy, and scroll to top.
8. **Footer**:
   - Quick "Get in touch" invitation, live Indian Standard Time (IST) clock, and "Back to Top" smooth scroll.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```
The optimized static build will be placed in the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ Customization

All portfolio content is centralized in a single typed configuration file:
👉 [**`src/data/portfolioData.ts`**](./src/data/portfolioData.ts)

- **Update Bio & Links**: Modify `profile` object (name, headline, bio, socials, avatar).
- **Add / Remove Skills**: Edit `techStack` array.
- **Update Experience**: Modify `experience` array.
- **Showcase Projects**: Add your own project mockups to `public/projects/` and update `projects` array.
- **Education & Hobbies**: Edit `education` and `hobbies` arrays.

---

## 🚢 Deployment

### Deploy on Vercel
```bash
npx vercel
```

### Deploy on GitHub Pages
1. In `vite.config.ts`, set `base: '/portfolio/'` (if your repo is named `portfolio`).
2. Run:
```bash
npm run build
```
3. Deploy the `dist/` folder via GitHub Pages or GitHub Actions.

---

## 📄 License
MIT © Satya
