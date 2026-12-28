// Small helpers for adapting effects to the device. Safe to call on the client only.

export const canMatch = (query) =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query).matches
    : false

export const isMobileViewport = () => canMatch('(max-width: 768px)')
export const isCoarsePointer = () => canMatch('(pointer: coarse)')
export const prefersReducedMotion = () => canMatch('(prefers-reduced-motion: reduce)')

// Desktop-grade effects (tilt, magnetic, cursor glow) only run with a fine pointer.
export const supportsHoverEffects = () => !isCoarsePointer() && !prefersReducedMotion()
