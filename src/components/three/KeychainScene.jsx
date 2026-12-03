import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import HeroModel from './HeroModel.jsx'
import InteractiveObject from './InteractiveObject.jsx'

// Hero 3D stage. The object (HeroModel) and its behavior (InteractiveObject) are separate,
// so the Carnotaurus can replace the base model without touching the interactions.
export default function KeychainScene({ animate = true }) {
  const wrapper = useRef(null)
  const [visible, setVisible] = useState(true)

  // Stop rendering while the stage is off screen.
  useEffect(() => {
    const node = wrapper.current
    if (!node || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const frameloop = !animate ? 'demand' : visible ? 'always' : 'never'

  return <div ref={wrapper} className="home-object-canvas">
    <Canvas
      camera={{ position: [0, 0, 4.6], fov: 35 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      frameloop={frameloop}
      aria-hidden="true"
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      {/* Local studio lighting (no external HDR download) */}
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 3, 4]} scale={[6, 2, 1]} />
        <Lightformer intensity={1} position={[-4, 0, 2]} scale={[2, 6, 1]} color="#b9a6ef" />
        <Lightformer intensity={1} position={[4, -1, 2]} scale={[2, 6, 1]} color="#a9bff0" />
      </Environment>
      <Suspense fallback={null}>
        <InteractiveObject animate={animate}><HeroModel /></InteractiveObject>
      </Suspense>
      <ContactShadows position={[0, -1.25, 0]} opacity={0.22} scale={5} blur={2.6} far={2.5} />
    </Canvas>
  </div>
}
