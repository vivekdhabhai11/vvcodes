import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import SplitText from './SplitText'
import ErrorBoundary from './ErrorBoundary'
import Icon from './Icons'
import { brand, heroCopy } from '../data/content'
import { useMagnetic } from '../hooks/useMagnetic'
import { useSmoothScroll } from '../context/SmoothScrollContext'
import { scrollToSection } from '../lib/scroll'
import { supportsHoverEffects } from '../lib/device'
import './Hero.css'

// The 3D scene (Three.js + Drei) is code-split so the page shell paints immediately.
const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero({ ready }) {
  const sectionRef = useRef(null)
  const sceneRef = useRef(null)
  const glowRef = useRef(null)
  const eyebrowRef = useRef(null)
  const subRef = useRef(null)
  const titleRef = useRef(null)
  const ctaRef = useRef(null)
  const primaryRef = useRef(null)
  const ghostRef = useRef(null)
  const [inView, setInView] = useState(true)
  const { lenis } = useSmoothScroll()

  useMagnetic(primaryRef, 0.3)
  useMagnetic(ghostRef, 0.3)

  // Pause the 3D render loop when the hero is off-screen to save GPU/battery
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Cursor-following light plus subtle depth parallax on the copy
  useEffect(() => {
    const section = sectionRef.current
    const glow = glowRef.current
    if (!section || !glow || !supportsHoverEffects()) return undefined

    const xTo = gsap.quickTo(glow, 'x', { duration: 1.2, ease: 'power3' })
    const yTo = gsap.quickTo(glow, 'y', { duration: 1.2, ease: 'power3' })
    const title = titleRef.current
    const sub = subRef.current
    const titleX = gsap.quickTo(title, 'x', { duration: 1.4, ease: 'power3' })
    const titleY = gsap.quickTo(title, 'y', { duration: 1.4, ease: 'power3' })
    const subX = gsap.quickTo(sub, 'x', { duration: 1.6, ease: 'power3' })
    const subY = gsap.quickTo(sub, 'y', { duration: 1.6, ease: 'power3' })

    const onMove = (e) => {
      const rect = section.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      xTo(e.clientX - rect.left)
      yTo(e.clientY - rect.top)
      titleX(px * -14)
      titleY(py * -8)
      subX(px * -6)
      subY(py * -4)
    }
    section.addEventListener('pointermove', onMove)
    return () => {
      section.removeEventListener('pointermove', onMove)
      gsap.killTweensOf([title, sub])
      gsap.set([title, sub], { clearProps: 'x,y' })
    }
  }, [])

  // Entrance choreography (runs once the loader has finished)
  useGSAP(
    () => {
      if (!ready) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('[data-split-word]', { yPercent: 115, duration: 1.5, stagger: 0.075 }, 0)
        .from(sceneRef.current, { opacity: 0, scale: 0.85, duration: 2.2, ease: 'power3.out' }, 0.1)
        .from(eyebrowRef.current, { opacity: 0, y: 20, duration: 1 }, 0.25)
        .from(subRef.current, { opacity: 0, y: 30, duration: 1.2 }, 0.75)
        .from(ctaRef.current.children, { opacity: 0, y: 30, stagger: 0.12, duration: 1 }, 0.95)
        .from('.hero-scroll', { opacity: 0, duration: 1 }, 1.3)
    },
    { scope: sectionRef, dependencies: [ready] },
  )

  // Scene drifts upward as the hero scrolls away (parallax)
  useGSAP(
    () => {
      gsap.to(sceneRef.current, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: sectionRef },
  )

  const go = (e, hash) => {
    e.preventDefault()
    scrollToSection(lenis, hash)
  }

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-halo" aria-hidden="true" />
      <div className="hero-cursor-light" ref={glowRef} aria-hidden="true" />

      <div className="hero-scene" ref={sceneRef} aria-hidden="true">
        <ErrorBoundary fallback={<div className="hero-scene-fallback" />}>
          <Suspense fallback={null}>
            <HeroScene active={inView} />
          </Suspense>
        </ErrorBoundary>
      </div>

      <div className="container hero-content">
        <p className="eyebrow" ref={eyebrowRef}>
          {brand.tagline}
        </p>

        <h1 className="display hero-title" ref={titleRef}>
          <SplitText lines={heroCopy.headline} as="span" />
        </h1>

        <p className="hero-sub" ref={subRef}>
          {heroCopy.subline}
        </p>

        <div className="hero-ctas" ref={ctaRef}>
          <a ref={primaryRef} href="#projects" className="btn btn-primary" onClick={(e) => go(e, '#projects')}>
            Explore Projects
            <Icon name="arrow" size={16} className="arrow" />
          </a>
          <a ref={ghostRef} href="#contact" className="btn btn-ghost" onClick={(e) => go(e, '#contact')}>
            Let&apos;s Talk
          </a>
        </div>
      </div>

      <a href="#about" className="hero-scroll" onClick={(e) => go(e, '#about')} aria-label="Scroll to about section">
        <span className="hero-scroll-mouse">
          <span className="hero-scroll-dot" />
        </span>
        <span className="hero-scroll-text">Scroll</span>
      </a>
    </section>
  )
}
