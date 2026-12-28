import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/device'

/**
 * Creates a Lenis smooth-scroll instance and keeps it in lockstep with GSAP's
 * ticker and ScrollTrigger. Everything is torn down on unmount.
 */
export function useSmoothScroll() {
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    // Respect users who ask for less motion: native scrolling is fine there.
    if (prefersReducedMotion()) return undefined

    const instance = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    })

    const onScroll = () => ScrollTrigger.update()
    const unsubscribe = instance.on('scroll', onScroll)

    const onTick = (time) => instance.raf(time * 1000)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    // One-time sync of an external system (Lenis) into React state for consumers
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance)

    return () => {
      gsap.ticker.remove(onTick)
      unsubscribe?.()
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return lenis
}
