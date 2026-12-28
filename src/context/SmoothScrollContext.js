import { createContext, useContext } from 'react'

// Holds the active Lenis instance (or null) so any component can scroll smoothly.
export const SmoothScrollContext = createContext({ lenis: null })

export const useSmoothScroll = () => useContext(SmoothScrollContext)
