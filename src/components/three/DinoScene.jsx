import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import Carnotaurus from './Carnotaurus.jsx'
import Island from './Island.jsx'

// Where the dinosaur's feet stand (scene units). The island is placed so its open area is here.
// Camera and sizes were checked over every animation so nothing is cut off in the 4:3 stage.
const FEET = [0.774, -0.75, 0]

// Hero 3D stage: the Carnotaurus on its island. It stops rendering while off screen; with reduced
// motion it renders only on demand (a still pose, moving only when a button is pressed).
export default function DinoScene({ command, animate = true, onStatus, onPet }) {
  const wrapper = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const node = wrapper.current
    if (!node || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const frameloop = !visible ? 'never' : animate ? 'always' : 'demand'

  return <div ref={wrapper} className="home-object-canvas">
    <Canvas
      camera={{ position: [0, 2.1, 6.2], fov: 35 }}
      onCreated={({ camera }) => camera.lookAt(0, -0.2, 0)}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      frameloop={frameloop}
      aria-hidden="true"
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      {/* Local studio lighting (no external HDR download) */}
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 3, 4]} scale={[6, 2, 1]} />
        <Lightformer intensity={1} position={[-4, 0, 2]} scale={[2, 6, 1]} color="#b9a6ef" />
        <Lightformer intensity={1} position={[4, -1, 2]} scale={[2, 6, 1]} color="#a9bff0" />
      </Environment>
      <Suspense fallback={null}>
        <Island feet={FEET} />
        <Carnotaurus command={command} animate={animate} onStatus={onStatus} onPet={onPet} feet={FEET} />
      </Suspense>
    </Canvas>
  </div>
}
