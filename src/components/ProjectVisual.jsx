import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import ErrorBoundary from './ErrorBoundary'
import StudioEnvironment from '../three/StudioEnvironment'
import RimLights from '../three/RimLights'
import { ProductScene, ChartScene, OrbitScene, CoreScene } from '../three/ProjectScenes'
import { isMobileViewport } from '../lib/device'

const PROJECT_SCENES = {
  product: ProductScene,
  chart: ChartScene,
  orbit: OrbitScene,
  core: CoreScene,
}

/**
 * Hosts one project's unique 3D scene inside its card.
 * The render loop only runs while the card is visible, and falls back to a
 * CSS orb if WebGL is unavailable.
 */
export default function ProjectVisual({ scene, hoverRef, hue }) {
  const wrapRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [mobile] = useState(() => isMobileViewport())
  const SceneComponent = PROJECT_SCENES[scene]

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const fallback = (
    <div className="project-visual-fallback" style={{ '--hue': hue }}>
      <span className="project-orb" />
    </div>
  )

  return (
    <div className="project-visual-canvas" ref={wrapRef}>
      <ErrorBoundary fallback={fallback}>
        {SceneComponent && (
          <Canvas
            dpr={mobile ? [1, 1.25] : [1, 1.6]}
            camera={{ position: [0, 0.55, 5.2], fov: 36 }}
            gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
            frameloop={inView ? 'always' : 'never'}
            style={{ position: 'absolute', inset: 0 }}
          >
            <StudioEnvironment />
            <RimLights intensity={0.9} />
            <SceneComponent hoverRef={hoverRef} />
          </Canvas>
        )}
      </ErrorBoundary>
    </div>
  )
}
