import { brand, navLinks, socials } from '../data/content'
import { useSmoothScroll } from '../context/SmoothScrollContext'
import { scrollToSection } from '../lib/scroll'
import Icon from './Icons'
import './Footer.css'

export default function Footer() {
  const { lenis } = useSmoothScroll()
  const year = new Date().getFullYear()

  const handleNav = (e, href) => {
    e.preventDefault()
    scrollToSection(lenis, href)
  }

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#home" className="brand" onClick={(e) => handleNav(e, '#home')} aria-label={`${brand.name} back to top`}>
            <span className="brand-vv silver-text">VV</span>
            <span className="brand-dot">.</span>
            <span className="brand-codes silver-text">CODES</span>
          </a>
          <p className="footer-tagline">{brand.tagline}. Crafting cinematic digital experiences.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNav(e, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <ul className="footer-socials" aria-label="Social profiles">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                <Icon name={s.icon} size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {year} {brand.copyrightHolder}. All rights reserved.
        </p>
        <p>Crafted with React, Three.js &amp; GSAP</p>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        VV.CODES
      </div>
    </footer>
  )
}
