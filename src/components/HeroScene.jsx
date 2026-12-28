import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import StudioEnvironment from '../three/StudioEnvironment'
import RimLights from '../three/RimLights'
import { isMobileViewport } from '../lib/device'

/**
 * Places the object relative to the real visible area, so it never sits on top of
 * the headline in landscape, portrait, or tablet layouts.
 */
function useResponsiveLayout() {
  const viewport = useThree((s) => s.viewport)
  const pxHeight = useThree((s) => s.size.height)
  const aspect = viewport.width / viewport.height
  const portrait = aspect < 1.05

  if (portrait) {
    // Scale to the screen width, then sit the object in the band between the navbar and the copy
    const scale = THREE.MathUtils.clamp(viewport.width * 0.15, 0.34, 0.44)
    const navWorld = (84 / pxHeight) * viewport.height
    const topBound = viewport.height / 2 - navWorld - 0.05
    const y = topBound - 1.3 * scale
    return { position: [0, y, 0], scale }
  }

  // Landscape: anchor the object in the right third, keeping its full body clear of the headline
  // Sized by width so 4:3 laptops and ultrawide screens both keep the object inside the frame
  const scale = THREE.MathUtils.clamp(viewport.width / 8.4, 0.55, 0.92)
  return { position: [viewport.width * 0.35, 0, 0], scale }
}

/** Chrome torus knot with an electric-blue energy core and orbit ring. */
function MetallicObject({ mobile }) {
  const group = useRef(null)
  const knot = useRef(null)
  const core = useRef(null)
  const ring = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const g = group.current
    if (!g) return

    // Mouse-reactive tilt and drift layered over a slow idle rotation
    const targetY = pointer.current.x * 0.45 + t * 0.12
    const targetX = pointer.current.y * 0.3
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 3, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 3, delta)
    g.position.x = THREE.MathUtils.damp(g.position.x, pointer.current.x * 0.12, 3, delta)
    g.position.y = THREE.MathUtils.damp(g.position.y, pointer.current.y * 0.1, 3, delta)

    if (knot.current) knot.current.rotation.z += delta * 0.08
    if (core.current) core.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05)
    if (ring.current) ring.current.rotation.z += delta * 0.35
  })

  return (
    <group ref={group}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[1, 0.3, mobile ? 128 : 220, 24]} />
        <meshStandardMaterial color="#d9dee8" metalness={1} roughness={0.14} envMapIntensity={1.4} />
      </mesh>

      <mesh ref={core}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color="#1e6bff" emissive="#1e6bff" emissiveIntensity={1.6} roughness={0.25} metalness={0.4} />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.66, 1]} />
        <meshBasicMaterial color="#4d9bff" wireframe transparent opacity={0.3} />
      </mesh>

      <mesh ref={ring} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.008, 12, mobile ? 96 : 192]} />
        <meshBasicMaterial color="#4d9bff" transparent opacity={0.85} />
      </mesh>
    </group>
  )
}

/** Sits inside the Canvas so it can read the live viewport and reposition the object. */
function FittedObject({ mobile }) {
  const layout = useResponsiveLayout()
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.9} floatingRange={[-0.12, 0.12]}>
      <group position={layout.position} scale={layout.scale}>
        <MetallicObject mobile={mobile} />
      </group>
    </Float>
  )
}

export default function HeroScene({ active = true }) {
  const [mobile] = useState(() => isMobileViewport())

  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 6.5], fov: 40 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      style={{ position: 'absolute', inset: 0 }}
    >
      <StudioEnvironment />
      <RimLights />

      <FittedObject mobile={mobile} />

      <Sparkles count={mobile ? 28 : 70} scale={[7, 5, 4]} size={3} speed={0.35} color="#4d9bff" opacity={0.9} noise={1} />
      <Sparkles count={mobile ? 18 : 40} scale={[9, 6, 5]} size={1.8} speed={0.2} color="#e5e7eb" opacity={0.55} />
    </Canvas>
  )
}
