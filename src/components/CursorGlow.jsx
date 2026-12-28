import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { supportsHoverEffects } from '../lib/device'
import './CursorGlow.css'

/** A soft blue light that trails the cursor across the whole site (desktop only). */
export default function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el || !supportsHoverEffects()) return undefined

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })

    const onMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      gsap.to(el, { opacity: 1, duration: 0.4, overwrite: 'auto' })
    }
    const onLeave = () => gsap.to(el, { opacity: 0, duration: 0.4, overwrite: 'auto' })

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf(el)
    }
  }, [])

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}
