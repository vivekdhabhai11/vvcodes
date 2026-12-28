/** Shared premium lighting rig: soft key, cool blue fill, and a rim light for edge definition. */
export default function RimLights({ intensity = 1 }) {
  return (
    <>
      <ambientLight intensity={0.22 * intensity} />
      <directionalLight position={[4, 5, 6]} intensity={1.5 * intensity} color="#ffffff" />
      <directionalLight position={[-5, 2, -4]} intensity={2.2 * intensity} color="#7fb4ff" />
      <pointLight position={[-3, -1, 3]} intensity={55 * intensity} color="#2f7bff" distance={12} decay={2} />
      <pointLight position={[3, -2, -2]} intensity={22 * intensity} color="#9fc8ff" distance={10} decay={2} />
    </>
  )
}
