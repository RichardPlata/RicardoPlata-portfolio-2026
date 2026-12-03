import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { Box3, NearestFilter, Vector3 } from 'three'

// Current hero object: base model hanging from a keychain ring.
// To switch to the Carnotaurus, change MODEL_URL (and MODEL_HEIGHT if needed).
// Everything about motion and interaction lives in InteractiveObject.jsx.
//
// Base model credit (CC BY 4.0 — attribution required, shown on the Home):
// "Voxel Chicken" by nadiabellamorris — https://sketchfab.com/3d-models/voxel-chicken-4d26c963e0484e708835ca04cfa626fc
export const MODEL_URL = '/models/voxel-chicken.glb'
const MODEL_HEIGHT = 1.55
const CHAIN_LENGTH = 0.56 // distance from the ring's center to the top of the model

const metal = { color: '#c9ccd3', metalness: 1, roughness: 0.28 }

function Model() {
  const { scene } = useGLTF(MODEL_URL)
  const model = useMemo(() => {
    const root = scene.clone(true)
    // Voxel palette textures look sharp only with nearest filtering.
    root.traverse((node) => {
      if (node.isMesh && node.material?.map) {
        node.material.map.magFilter = NearestFilter
        node.material.map.needsUpdate = true
      }
    })
    // Normalize: scale to MODEL_HEIGHT and put the top-center of the model at the origin.
    const box = new Box3().setFromObject(root)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const scale = MODEL_HEIGHT / size.y
    root.scale.setScalar(scale)
    root.position.set(-center.x * scale, -box.max.y * scale, -center.z * scale)
    return root
  }, [scene])
  return <primitive object={model} />
}

// Ring + two links. The model hangs from the last link.
function KeyRing() {
  return <group>
    <mesh>
      <torusGeometry args={[0.2, 0.035, 20, 64]} />
      <meshStandardMaterial {...metal} />
    </mesh>
    <mesh position={[0, -0.3, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.09, 0.022, 12, 32]} />
      <meshStandardMaterial {...metal} />
    </mesh>
    <mesh position={[0, -0.45, 0]}>
      <torusGeometry args={[0.08, 0.02, 12, 32]} />
      <meshStandardMaterial {...metal} />
    </mesh>
  </group>
}

export default function HeroModel() {
  return <group>
    <KeyRing />
    <group position={[0, -CHAIN_LENGTH, 0]}><Model /></group>
  </group>
}

useGLTF.preload(MODEL_URL)
