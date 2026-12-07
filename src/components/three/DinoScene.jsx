import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import Carnotaurus from './Carnotaurus.jsx'
import DinoNametag from './DinoNametag.jsx'

// Where the dinosaur's feet stand (scene units). With the camera below, every animation
// stays inside the square stage, even while the dinosaur turns toward the pointer.
const FEET = [-0.42, -0.76, 0]

// Hero 3D stage: the Carnotaurus on its own, as the protagonist. It stops rendering while off screen; with reduced
// motion it renders only on demand (a still pose, moving only when a button is pressed).
export default function DinoScene({ command, animate = true, onStatus, onPet }) {
  const wrapper = useRef(null)
  const nametag = useRef(null)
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
      camera={{ position: [0, 0.2, 4.6], fov: 35 }}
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
        <Carnotaurus command={command} animate={animate} onStatus={onStatus} onPet={onPet} feet={FEET} tagRef={nametag} />
      </Suspense>
      <ContactShadows position={[0, FEET[1], 0]} opacity={0.28} scale={6} blur={2.4} far={2} />
    </Canvas>
    <DinoNametag ref={nametag} />
  </div>
}
