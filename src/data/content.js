/*
 * ✏️  EDIT ME — all copy, links and sample data for the site live here.
 * Placeholder values are marked so you can replace them with your own.
 */

export const brand = {
  name: 'VV.CODES',
  tagline: 'Creative development studio',
  email: 'hello@vvcodes.dev', // placeholder — replace with your email
  copyrightHolder: 'VV.CODES',
}

export const heroCopy = {
  headline: ['We create', 'digital', 'experiences.'],
  subline:
    'VV.CODES engineers cinematic websites and interactive 3D worlds where motion, light and code meet.',
}

export const aboutCopy = {
  heading: ['Beyond', 'Ordinary Code.'],
  paragraphs: [
    'VV.CODES is a creative development studio focused on the space where engineering meets art direction. We build high-performance interfaces, immersive WebGL scenes and motion systems that make brands feel alive.',
    'Every project starts with a clear idea and ends with pixel-level polish: fluid scroll, considered micro-interactions and performance tuned for every device.',
  ],
  stats: [
    { value: 5, suffix: '+', label: 'Years crafting code' },
    { value: 40, suffix: '+', label: 'Projects shipped' },
    { value: 25, suffix: '+', label: 'Happy clients' },
    { value: 100, suffix: '%', label: 'Performance-first' },
  ],
}

// Sample projects — each has its own 3D scene (product | chart | orbit | core).
// Replace title, description, tags, link, year and role freely.
export const projects = [
  {
    id: '01',
    title: 'Nebula Commerce',
    category: 'E-commerce · WebGL',
    scene: 'product',
    year: '2026',
    role: 'Creative development',
    description:
      'An immersive storefront with a real-time 3D product configurator and scroll-driven product storytelling.',
    tags: ['React', 'Three.js', 'GSAP'],
    link: 'https://github.com',
    hue: '#4d9bff',
  },
  {
    id: '02',
    title: 'Pulse Dashboard',
    category: 'Web App · Analytics',
    scene: 'chart',
    year: '2025',
    role: 'Frontend engineering',
    description:
      'A fluid analytics dashboard with live-updating data visualisations, glass UI and buttery-smooth transitions.',
    tags: ['React', 'JavaScript', 'CSS'],
    link: 'https://github.com',
    hue: '#1e6bff',
  },
  {
    id: '03',
    title: 'Orbit Studio',
    category: 'Agency Site · Motion',
    scene: 'orbit',
    year: '2025',
    role: 'Motion design & build',
    description:
      'A cinematic agency website featuring Lenis smooth scrolling, pinned storytelling and magnetic interactions.',
    tags: ['GSAP', 'Lenis', 'HTML'],
    link: 'https://github.com',
    hue: '#9fc8ff',
  },
  {
    id: '04',
    title: 'Insight Engine',
    category: 'Tooling · Python',
    scene: 'core',
    year: '2024',
    role: 'Systems & tooling',
    description:
      'A data-processing toolkit with a C++ core for speed and a Python API for rapid analysis workflows.',
    tags: ['Python', 'C++'],
    link: 'https://github.com',
    hue: '#6aa8ff',
  },
]

// Technology experience is shown as 3 signal segments rather than percentages:
// 3 = daily driver · 2 = confident in production · 1 = working knowledge.
// Edit names, notes and levels to match your own experience.
export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend craft',
    summary: 'Interfaces that are fast, accessible and pixel-precise.',
    items: [
      { name: 'React', level: 3, note: 'Components, hooks & state' },
      { name: 'JavaScript', level: 3, note: 'Modern ES, async & tooling' },
      { name: 'HTML', level: 3, note: 'Semantic, accessible markup' },
      { name: 'CSS', level: 3, note: 'Layout, motion & glass UI' },
    ],
  },
  {
    id: 'motion',
    title: '3D & motion',
    summary: 'Scenes and choreography that feel cinematic on any device.',
    items: [
      { name: 'Three.js', level: 2, note: '3D scenes & materials' },
      { name: 'GSAP', level: 3, note: 'Timelines & ScrollTrigger' },
    ],
  },
  {
    id: 'systems',
    title: 'Languages & systems',
    summary: 'Performance-critical cores and the tooling around them.',
    items: [
      { name: 'Python', level: 2, note: 'Automation & data tooling' },
      { name: 'C++', level: 2, note: 'Performance-critical code' },
    ],
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
