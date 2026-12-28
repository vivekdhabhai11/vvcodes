import AdminPage from './components/AdminPage'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SmoothScrollContext } from './context/SmoothScrollContext'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { ScrollTrigger, useGSAP } from './lib/gsap'
import { parallaxLayers } from './animations/reveal'
import Loader from './components/Loader'
import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  if (window.location.pathname.startsWith('/admin')) return <AdminPage />
  const [loaded, setLoaded] = useState(false)
  const lenis = useSmoothScroll()
  const mainRef = useRef(null)
  const contextValue = useMemo(() => ({ lenis }), [lenis])

  // Keep the page locked while the loader plays, then release it
  useEffect(() => {
    if (!lenis) return
    if (loaded) lenis.start()
    else lenis.stop()
  }, [lenis, loaded])

  // Recalculate scroll positions once layout and web fonts are settled
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (loaded) refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [loaded])

  // Decorative parallax layers across all sections (data-parallax)
  useGSAP(() => parallaxLayers(mainRef.current), { scope: mainRef })

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      <CursorGlow />
      <Navbar ready={loaded} />

      <main ref={mainRef}>
        <Hero ready={loaded} />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </SmoothScrollContext.Provider>
  )
}
