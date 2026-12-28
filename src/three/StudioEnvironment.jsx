import { useMemo, useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Generates a local studio reflection map so metallic surfaces read as real chrome.
 * Shared by the hero and project scenes. Nothing is downloaded at runtime.
 */
export default function StudioEnvironment() {
  const gl = useThree((s) => s.gl)

  const envMap = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()
    return texture
  }, [gl])

  useEffect(() => () => envMap.dispose(), [envMap])

  return <primitive attach="environment" object={envMap} />
}
