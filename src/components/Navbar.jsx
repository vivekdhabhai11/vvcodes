import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { navLinks, brand } from '../data/content'
import { useSmoothScroll } from '../context/SmoothScrollContext'
import { scrollToSection } from '../lib/scroll'
import './Navbar.css'

export default function Navbar({ ready }) {
  const { lenis } = useSmoothScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const overlayRef = useRef(null)
  const barRef = useRef(null)

  // Glass background once the user leaves the top of the page
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Pause smooth scrolling while the mobile menu is open
  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [open, lenis])

  // Close the menu on Escape
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Circular reveal for the mobile overlay
  useGSAP(
    () => {
      const overlay = overlayRef.current
      if (!overlay) return
      if (open) {
        gsap.set(overlay, { visibility: 'visible' })
        gsap.fromTo(
          overlay,
          { clipPath: 'circle(0% at 100% 0%)' },
          { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' },
        )
        gsap.fromTo(
          '.nav-overlay-link',
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: 'expo.out', delay: 0.3 },
        )
      } else {
        gsap.to(overlay, {
          clipPath: 'circle(0% at 100% 0%)',
          duration: 0.7,
          ease: 'expo.inOut',
          onComplete: () => gsap.set(overlay, { visibility: 'hidden' }),
        })
      }
    },
    { dependencies: [open], scope: overlayRef },
  )

  // Hamburger icon morph
  useEffect(() => {
    if (!barRef.current) return
    const [a, b, c] = barRef.current.children
    gsap.to(a, { y: open ? 7 : 0, rotate: open ? 45 : 0, duration: 0.5, ease: 'expo.out' })
    gsap.to(b, { opacity: open ? 0 : 1, scaleX: open ? 0 : 1, duration: 0.3 })
    gsap.to(c, { y: open ? -7 : 0, rotate: open ? -45 : 0, duration: 0.5, ease: 'expo.out' })
  }, [open])

  const handleNav = (e, href) => {
    e.preventDefault()
    setOpen(false)
    // Let the overlay start closing before scrolling
    window.setTimeout(() => scrollToSection(lenis, href), open ? 350 : 0)
  }

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${ready ? 'is-ready' : ''}`}>
        <div className="navbar-inner container">
          <a href="#home" className="brand" onClick={(e) => handleNav(e, '#home')} aria-label={`${brand.name} home`}>
            <span className="brand-vv silver-text">VV</span>
            <span className="brand-dot">.</span>
            <span className="brand-codes silver-text">CODES</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link" onClick={(e) => handleNav(e, link.href)}>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="burger" ref={barRef} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className="nav-overlay"
        ref={overlayRef}
        style={{ visibility: 'hidden' }}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <nav className="nav-overlay-links" aria-label="Mobile">
          {navLinks.map((link) => (
            <div className="nav-overlay-line" key={link.href}>
              <a href={link.href} className="nav-overlay-link display" onClick={(e) => handleNav(e, link.href)}>
                {link.label}
              </a>
            </div>
          ))}
        </nav>
      </div>
    </>
  )
}
