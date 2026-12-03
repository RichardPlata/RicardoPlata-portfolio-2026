import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'

// Temporary base object: an abstract keychain built from primitives.
// To swap in the final Carnotaurus, replace <KeychainModel /> with a component that
// loads the model, e.g. `const { scene } = useGLTF('/models/carnotaurus.glb')`
// (put the .glb in public/models/), and keep <Swing> so the interaction stays the same.

const metal = { color: '#c9ccd3', metalness: 1, roughness: 0.28 }

function KeychainModel() {
  return <group>
    {/* Split ring */}
    <mesh>
      <torusGeometry args={[0.42, 0.045, 24, 72]} />
      <meshStandardMaterial {...metal} />
    </mesh>
    {/* Link between ring and tag */}
    <mesh position={[0, -0.5, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.12, 0.032, 16, 40]} />
      <meshStandardMaterial {...metal} />
    </mesh>
    {/* Tag */}
    <RoundedBox args={[1.05, 1.35, 0.16]} radius={0.14} smoothness={4} position={[0, -1.3, 0]}>
      <meshPhysicalMaterial color="#6854d9" roughness={0.35} clearcoat={1} clearcoatRoughness={0.25} />
    </RoundedBox>
    {/* Eyelet */}
    <mesh position={[0, -0.74, 0.085]}>
      <torusGeometry args={[0.07, 0.025, 12, 32]} />
      <meshStandardMaterial {...metal} />
    </mesh>
    {/* Soft inlay on the front of the tag */}
    <mesh position={[0, -1.4, 0.082]}>
      <circleGeometry args={[0.27, 48]} />
      <meshStandardMaterial color="#efeafd" roughness={0.6} />
    </mesh>
  </group>
}

// Hangs from the ring: gentle pendulum swing plus a slow turn that follows the pointer.
function Swing({ animate, children }) {
  const pivot = useRef()
  useFrame((state) => {
    const node = pivot.current
    if (!node || !animate) return
    const t = state.clock.elapsedTime
    const { x, y } = state.pointer
    node.rotation.z = Math.sin(t * 0.9) * 0.06
    node.rotation.y = MathUtils.lerp(node.rotation.y, Math.sin(t * 0.35) * 0.45 + x * 0.6, 0.05)
    node.rotation.x = MathUtils.lerp(node.rotation.x, -y * 0.2, 0.05)
  })
  return <group ref={pivot} position={[0, 1.05, 0]}>{children}</group>
}

export default function KeychainScene({ animate = true }) {
  return <Canvas
    camera={{ position: [0, 0, 4.6], fov: 35 }}
    dpr={[1, 2]}
    gl={{ alpha: true, antialias: true }}
    frameloop={animate ? 'always' : 'demand'}
    aria-hidden="true"
  >
    <ambientLight intensity={0.6} />
    <directionalLight position={[3, 4, 5]} intensity={1.4} />
    {/* Local studio lighting (no external HDR download) */}
    <Environment resolution={128}>
      <Lightformer intensity={2} position={[0, 3, 4]} scale={[6, 2, 1]} />
      <Lightformer intensity={1} position={[-4, 0, 2]} scale={[2, 6, 1]} color="#b9a6ef" />
      <Lightformer intensity={1} position={[4, -1, 2]} scale={[2, 6, 1]} color="#a9bff0" />
    </Environment>
    <Swing animate={animate}><KeychainModel /></Swing>
    <ContactShadows position={[0, -1.35, 0]} opacity={0.22} scale={5} blur={2.6} far={2} />
  </Canvas>
}
