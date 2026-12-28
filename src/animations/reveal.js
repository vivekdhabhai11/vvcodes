import { gsap, ScrollTrigger } from '../lib/gsap'

/*
 * Reusable GSAP motion helpers. Every helper creates tweens or ScrollTriggers
 * that are reverted automatically when the calling useGSAP scope unmounts.
 */

/** Rises masked words into place (used for every section heading). */
export function revealSplitWords(root, trigger, { duration = 1.3, stagger = 0.07, start = 'top 84%' } = {}) {
  if (!root) return null
  return gsap.from(root.querySelectorAll('[data-split-word]'), {
    yPercent: 115,
    duration,
    stagger,
    ease: 'expo.out',
    scrollTrigger: { trigger, start, once: true },
  })
}

/** Fades and lifts a set of elements in sequence when they enter the viewport. */
export function revealChildren(targets, trigger, { y = 50, stagger = 0.12, duration = 1.1, start = 'top 82%' } = {}) {
  return gsap.from(targets, {
    opacity: 0,
    y,
    stagger,
    duration,
    ease: 'expo.out',
    scrollTrigger: { trigger, start, once: true },
  })
}

/** Counts a number up once, when the element scrolls into view. */
export function countUp(el, target, { duration = 2, start = 'top 90%' } = {}) {
  if (!el) return null
  const counter = { value: 0 }
  return gsap.to(counter, {
    value: target,
    duration,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start, once: true },
    onUpdate: () => {
      el.textContent = String(Math.round(counter.value))
    },
  })
}

/**
 * Subtle scroll parallax. Add `data-parallax="<px>"` to a decorative element
 * and it drifts by that many pixels across its enclosing section.
 */
export function parallaxLayers(scope) {
  if (!scope) return
  scope.querySelectorAll('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax) || 60
    const section = el.closest('section') ?? el.parentElement
    gsap.fromTo(
      el,
      { y: -amount },
      {
        y: amount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  })
  ScrollTrigger.refresh()
}
