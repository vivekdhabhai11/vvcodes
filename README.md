# VV.CODES — Creative Development Portfolio

Cinematic, motion-driven portfolio built with React, Vite, React Three Fiber, GSAP (ScrollTrigger) and Lenis.

## Run locally

```bash
npm install
npm run dev        # development server → http://localhost:5173
```

Production build and preview:

```bash
npm run build
npm run preview    # → http://localhost:4173
```

## Customise

All copy, links, projects, skills and social profiles live in **`src/data/content.js`**.
Placeholder values (email, project links, skill levels, stats) are marked there.

## Project structure

```
src/
  components/   Loader, Navbar, Hero (+ HeroScene), About, Projects, ProjectCard,
                ProjectVisual, Skills, Contact, Footer, CursorGlow, SplitText,
                ErrorBoundary, Icons
  three/        Shared 3D: StudioEnvironment (reflections), RimLights (lighting),
                ProjectScenes (product · chart · orbit · core)
  animations/   reveal.js: reusable GSAP helpers (split-word reveals, staggered
                reveals, count-up, scroll parallax via data-parallax)
  hooks/        useSmoothScroll (Lenis + GSAP ticker), useMagnetic, useTilt
  lib/          gsap.js (plugin registration), device.js, scroll.js
  context/      SmoothScrollContext (shares the Lenis instance)
  data/         content.js (all editable copy, projects, skills and links)
```

## Notes

- Project 3D scenes are lazy-loaded and only render while their card is on screen.
- Skill levels are shown as three-segment experience indicators (Working · Confident · Daily driver).
- Decorative parallax layers use `data-parallax="<px>"`; they are scrubbed to scroll.
