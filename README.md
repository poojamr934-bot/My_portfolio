# Pooja M R | Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS + GSAP.

## Run it
1. Install Node.js (LTS).
2. In this folder run:  npm install
3. Then:               npm run dev
4. Open http://localhost:3000

## Sections (in page order)
Home (Hero) > About > Education (tear-apart screen) > Skills (orbit) > Experience (split screen)

## Where things are
- app/page.tsx        the order of the sections
- app/globals.css     colours (pine, forest, sage, mint, mustard), fonts, orbit animation
- components/         Nav, DotNav, Backdrop, Hero, About, EducationScroll, Skills, Experience, sparkle.ts
- public/pooja.png    your photo (transparent cutout)
- public/resume.pdf   the file behind the Download Resume button

## Easy edits
- Hero text: top of components/Hero.tsx (TAGLINE, INTRO, RESUME, EMAIL)
- About steps: STEPS list in components/About.tsx
- Education: STAGES list in components/EducationScroll.tsx
- Skills and tools: SKILLS and TOOLS lists in components/Skills.tsx
- Internships (add dates in `time`): LEFT and RIGHT in components/Experience.tsx
