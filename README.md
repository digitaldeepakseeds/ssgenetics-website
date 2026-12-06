# Reusable Content-Driven Website Template

Responsive Next.js website template powered by a single centralized `content.json` file.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project Structure

```text
content.json              # Centralized content & image paths for all pages/sections
public/placeholders/      # Temporary placeholder images
src/
├── app/                  # Layout, globals, and routes (/, /about, /services, /teams)
├── components/
│   ├── layout/           # Navbar, Footer, CustomCursor
│   ├── sections/         # Home page sections (Hero, About, Services, Team, Contact)
│   └── ui/               # Button, SectionHeading, AnimatedCounter, RevealOnScroll
├── hooks/
└── lib/                  # Content loader (content.ts), icon mapping (icons.tsx), animations, utils
```

## Customization

- **Content & Images:** Edit `content.json`
- **Colors & Theme Tokens:** Update CSS variables in `src/app/globals.css`

## Build

```bash
npm run build
npm start
```
