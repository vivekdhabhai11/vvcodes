import { useEffect } from 'react'
import { gsap } from '../lib/gsap'
import { supportsHoverEffects } from '../lib/device'

/**
 * Makes an element gently pull toward the cursor while hovered.
 * Returns nothing; attach by passing a ref.
 */
export function useMagnetic(ref, strength = 0.35) {
  useEffect(() => {
    const el = ref.current
    if (!el || !supportsHoverEffects()) return undefined

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - (rect.left + rect.width / 2)
      const y = e.clientY - (rect.top + rect.height / 2)
      xTo(x * strength)
      yTo(y * strength)
    }
    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)

    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf(el, 'x,y')
      gsap.set(el, { x: 0, y: 0 })
    }
  }, [ref, strength])
}
