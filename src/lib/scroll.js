const NAV_OFFSET = -84 // keeps section headings clear of the fixed navbar

/** Smoothly scrolls to an in-page anchor, using Lenis when available. */
export function scrollToSection(lenis, hash) {
  const target = document.querySelector(hash)
  if (!target) return
  if (lenis) {
    lenis.scrollTo(target, { offset: NAV_OFFSET, duration: 1.4 })
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + NAV_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
