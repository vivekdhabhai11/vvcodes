import { useEffect } from 'react'
import { gsap } from '../lib/gsap'
import { supportsHoverEffects } from '../lib/device'

/**
 * 3D tilt that follows the pointer across a card, with a moving glare layer.
 * Expects the element to contain an optional `.tilt-glare` child.
 */
export function useTilt(ref, maxTilt = 10) {
  useEffect(() => {
    const el = ref.current
    if (!el || !supportsHoverEffects()) return undefined

    const glare = el.querySelector('.tilt-glare')
    gsap.set(el, { transformPerspective: 1000, transformStyle: 'preserve-3d' })

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      gsap.to(el, {
        rotateY: (px - 0.5) * maxTilt * 2,
        rotateX: (0.5 - py) * maxTilt * 2,
        z: 24,
        duration: 0.5,
        ease: 'power3.out',
        overwrite: 'auto',
      })
      if (glare) {
        gsap.to(glare, {
          '--gx': `${px * 100}%`,
          '--gy': `${py * 100}%`,
          opacity: 1,
          duration: 0.4,
          overwrite: 'auto',
        })
      }
    }

    const onLeave = () => {
      gsap.to(el, { rotateX: 0, rotateY: 0, z: 0, duration: 0.8, ease: 'expo.out', overwrite: 'auto' })
      if (glare) gsap.to(glare, { opacity: 0, duration: 0.5, overwrite: 'auto' })
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)

    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf([el, glare].filter(Boolean))
      gsap.set(el, { clearProps: 'transform' })
    }
  }, [ref, maxTilt])
}
