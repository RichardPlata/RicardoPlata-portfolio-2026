import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { NearestFilter } from 'three'

// The island the Carnotaurus stands on. It never moves or turns: only the dinosaur reacts.
export const ISLAND_URL = '/models/island.glb'
export const ISLAND_SCALE = 0.036
// Spot in the open area left for the dinosaur, in island units (measured from the file:
// the grass there is at height 28). The scene puts this spot under the dinosaur's feet.
export const ISLAND_SPOT = [20, 28, 10]

export default function Island({ feet }) {
  const { scene } = useGLTF(ISLAND_URL)
  useMemo(() => {
    scene.traverse((node) => {
      if (!node.isMesh) return
      const material = node.material
      material.metalness = 0 // exported as 0.8, which turns the palette dark without reflections
      material.envMapIntensity = 0.4
      if (material.map) {
        material.map.magFilter = NearestFilter
        material.map.minFilter = NearestFilter
        material.map.generateMipmaps = false
        material.map.needsUpdate = true
      }
    })
  }, [scene])
  const [x, y, z] = ISLAND_SPOT
  const position = [feet[0] - x * ISLAND_SCALE, feet[1] - y * ISLAND_SCALE, feet[2] - z * ISLAND_SCALE]
  return <primitive object={scene} position={position} scale={ISLAND_SCALE} />
}

useGLTF.preload(ISLAND_URL)
