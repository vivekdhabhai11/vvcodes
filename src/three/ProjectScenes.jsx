import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const damp = THREE.MathUtils.damp

/* ---------------------------------------------------------------------------
 * 01 · Nebula Commerce — a metallic product on a glowing plinth with orbit rings.
 * Hover: the product speeds up, lifts and turns to show off its form.
 * ------------------------------------------------------------------------- */
export function ProductScene({ hoverRef }) {
  const product = useRef(null)
  const ring = useRef(null)
  const satellites = useRef([])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const hovered = hoverRef.current
    const g = product.current
    if (g) {
      g.rotation.y += delta * (hovered ? 0.9 : 0.28)
      g.rotation.x = damp(g.rotation.x, hovered ? -0.18 : Math.sin(t * 0.6) * 0.08, 3, delta)
      g.scale.setScalar(damp(g.scale.x, hovered ? 1.08 : 1, 4, delta))
    }
    if (ring.current) ring.current.rotation.z += delta * (hovered ? 0.8 : 0.3)

    satellites.current.forEach((m, i) => {
      if (!m) return
      const a = t * (hovered ? 1.6 : 0.7) + (i * Math.PI * 2) / 3
      m.position.set(Math.cos(a) * 1.62, Math.sin(a * 2) * 0.12, Math.sin(a) * 1.62)
    })
  })

  return (
    <group position={[0, -0.12, 0]}>
      {/* Plinth */}
      <mesh position={[0, -1.05, 0]}>
        <cylinderGeometry args={[1.9, 2.05, 0.14, 72]} />
        <meshStandardMaterial color="#0c0f18" metalness={0.9} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.97, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.9, 0.01, 12, 160]} />
        <meshBasicMaterial color="#4d9bff" />
      </mesh>

      {/* Product */}
      <group ref={product}>
        <RoundedBox args={[1.25, 1.25, 1.25]} radius={0.16} smoothness={5}>
          <meshStandardMaterial color="#d9dee8" metalness={1} roughness={0.16} envMapIntensity={1.3} />
        </RoundedBox>
        <mesh position={[0, 0, 0.66]}>
          <circleGeometry args={[0.28, 48]} />
          <meshStandardMaterial color="#1e6bff" emissive="#1e6bff" emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Orbit ring and satellites */}
      <group ref={ring} rotation={[Math.PI / 2.2, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.62, 0.01, 12, 160]} />
          <meshBasicMaterial color="#9fc8ff" transparent opacity={0.7} />
        </mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => (satellites.current[i] = el)}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshStandardMaterial color="#9fc8ff" emissive="#4d9bff" emissiveIntensity={2.2} />
        </mesh>
      ))}

      <Sparkles count={24} scale={[4, 3, 3]} size={2.2} speed={0.3} color="#4d9bff" opacity={0.7} />
    </group>
  )
}

/* ---------------------------------------------------------------------------
 * 02 · Pulse Dashboard — an extruded 3D chart on a glass panel.
 * Bars breathe in a wave; hover makes them rise and sharpen.
 * ------------------------------------------------------------------------- */
const BAR_HEIGHTS = [0.55, 0.95, 0.7, 1.35, 1.0, 1.6, 1.15]
const BASE_Y = -0.95

export function ChartScene({ hoverRef }) {
  const group = useRef(null)
  const bars = useRef([])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const hovered = hoverRef.current
    if (group.current) {
      group.current.rotation.y = damp(group.current.rotation.y, Math.sin(t * 0.4) * 0.22 + (hovered ? 0.18 : 0), 3, delta)
      group.current.rotation.x = damp(group.current.rotation.x, hovered ? -0.12 : -0.22, 3, delta)
    }
    bars.current.forEach((mesh, i) => {
      if (!mesh) return
      const wave = 1 + 0.12 * Math.sin(t * 1.6 + i * 0.7)
      const target = BAR_HEIGHTS[i] * (hovered ? 1.22 : 1) * wave
      mesh.scale.y = damp(mesh.scale.y, target, 5, delta)
      mesh.position.y = BASE_Y + mesh.scale.y / 2 + 0.05
    })
  })

  return (
    <group ref={group} position={[0, 0.05, 0]}>
      {/* Glass backdrop panel */}
      <RoundedBox args={[3.4, 2.5, 0.05]} radius={0.12} smoothness={4} position={[0, 0.2, -0.7]}>
        <meshStandardMaterial color="#8fb8ff" transparent opacity={0.1} roughness={0.1} metalness={0.2} depthWrite={false} />
      </RoundedBox>

      {/* Base */}
      <RoundedBox args={[3.1, 0.12, 1.5]} radius={0.05} smoothness={3} position={[0, BASE_Y - 0.02, 0]}>
        <meshStandardMaterial color="#c9ced8" metalness={1} roughness={0.22} envMapIntensity={1.2} />
      </RoundedBox>

      {BAR_HEIGHTS.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (bars.current[i] = el)}
          position={[(i - 3) * 0.4, BASE_Y, 0]}
        >
          <boxGeometry args={[0.26, 1, 0.26]} />
          <meshStandardMaterial color="#2f7bff" emissive="#1e6bff" emissiveIntensity={0.45} metalness={0.7} roughness={0.2} />
        </mesh>
      ))}

      <Sparkles count={20} scale={[3.6, 2.4, 2]} size={2} speed={0.25} color="#9fc8ff" opacity={0.6} />
    </group>
  )
}

/* ---------------------------------------------------------------------------
 * 03 · Orbit Studio — a chrome core with three tilted orbital rings.
 * Hover: the satellites accelerate and the rings tighten their spin.
 * ------------------------------------------------------------------------- */
const ORBITS = [
  { r: 1.0, tilt: [Math.PI / 2.4, 0, 0.2], dir: 1, speed: 0.8, color: '#ffffff' },
  { r: 1.4, tilt: [0.3, Math.PI / 3, 0], dir: -1, speed: 0.6, color: '#7fb4ff' },
  { r: 1.8, tilt: [1.2, -0.4, 0.5], dir: 1, speed: 0.45, color: '#4d9bff' },
]

export function OrbitScene({ hoverRef }) {
  const group = useRef(null)
  const sats = useRef([])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const hovered = hoverRef.current
    const boost = hovered ? 2.2 : 1
    if (group.current) group.current.rotation.y += delta * (hovered ? 0.35 : 0.12)

    ORBITS.forEach((o, i) => {
      const m = sats.current[i]
      if (!m) return
      const a = t * o.speed * boost * o.dir + i * 2.1
      m.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0)
    })
  })

  return (
    <group ref={group}>
      {/* Chrome core */}
      <mesh>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color="#e5e9f2" metalness={1} roughness={0.12} envMapIntensity={1.5} />
      </mesh>
      {/* Wire shell */}
      <mesh>
        <icosahedronGeometry args={[0.7, 2]} />
        <meshBasicMaterial color="#4d9bff" wireframe transparent opacity={0.22} />
      </mesh>

      {ORBITS.map((o, i) => (
        <group key={i} rotation={o.tilt}>
          <mesh>
            <torusGeometry args={[o.r, 0.012, 12, 160]} />
            <meshBasicMaterial color={o.color} transparent opacity={0.8} />
          </mesh>
          <mesh ref={(el) => (sats.current[i] = el)}>
            <sphereGeometry args={[0.075, 24, 24]} />
            <meshStandardMaterial color="#ffffff" emissive={o.color} emissiveIntensity={2.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ---------------------------------------------------------------------------
 * 04 · Insight Engine — translucent data layers around a glowing core.
 * Hover: the layers separate to reveal the pipeline inside.
 * ------------------------------------------------------------------------- */
const LAYERS = [-0.7, 0, 0.7]

export function CoreScene({ hoverRef }) {
  const group = useRef(null)
  const layers = useRef([])
  const crystal = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const hovered = hoverRef.current
    if (group.current) group.current.rotation.y += delta * (hovered ? 0.4 : 0.16)
    if (crystal.current) {
      crystal.current.rotation.y += delta * 0.9
      crystal.current.rotation.x = Math.sin(t * 0.7) * 0.2
    }
    layers.current.forEach((g, i) => {
      if (!g) return
      const spread = hovered ? 1.35 : 1
      g.position.y = damp(g.position.y, LAYERS[i] * spread, 4, delta)
    })
  })

  return (
    <group ref={group} rotation={[0.35, 0, 0]}>
      {/* Core */}
      <mesh ref={crystal}>
        <octahedronGeometry args={[0.36, 0]} />
        <meshStandardMaterial color="#c9ced8" emissive="#1e6bff" emissiveIntensity={1.4} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Vertical pipeline */}
      <mesh>
        <cylinderGeometry args={[0.012, 0.012, 2.6, 12]} />
        <meshBasicMaterial color="#9fc8ff" transparent opacity={0.45} />
      </mesh>

      {LAYERS.map((y, i) => (
        <group key={i} ref={(el) => (layers.current[i] = el)} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[1.2, 1.2, 0.06, 72]} />
            <meshStandardMaterial
              color="#6aa8ff"
              transparent
              opacity={0.3}
              metalness={0.7}
              roughness={0.12}
              depthWrite={false}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.2, 0.012, 12, 160]} />
            <meshBasicMaterial color="#9fc8ff" />
          </mesh>
        </group>
      ))}

      <Sparkles count={30} scale={[2.6, 2.6, 2.6]} size={2.2} speed={0.4} color="#7fb4ff" opacity={0.8} />
    </group>
  )
}

