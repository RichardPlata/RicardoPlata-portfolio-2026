import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'

const IDLE_AFTER = 2.5 // seconds without pointer movement before the idle motion takes over
const HOP_DURATION = 0.75

// Makes any child feel like a hanging collectible:
// - follows the pointer with a smooth, limited turn (mouse anywhere on the page, or touch drag)
// - idles with a slow sway when nobody is interacting
// - hops and spins once on click or tap
// The child is hung from `pivot`, so the swing happens around the keychain ring.
export default function InteractiveObject({ animate = true, pivot = [0, 0.95, 0], children }) {
  const swing = useRef()
  const lift = useRef()
  const { gl } = useThree()
  const input = useRef({ x: 0, y: 0, lastMove: -Infinity, hopStart: -Infinity })

  useEffect(() => {
    if (!animate) return undefined
    const canvas = gl.domElement
    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      // Normalized to roughly -1..1 within 1.5 canvas widths of the object.
      input.current.x = MathUtils.clamp((event.clientX - cx) / (rect.width * 0.75), -1, 1)
      input.current.y = MathUtils.clamp((event.clientY - cy) / (rect.height * 0.75), -1, 1)
      input.current.lastMove = performance.now() / 1000
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [animate, gl])

  useFrame((state, delta) => {
    if (!animate || !swing.current || !lift.current) return
    const now = performance.now() / 1000
    const t = state.clock.elapsedTime
    const { x, y, lastMove, hopStart } = input.current
    const idle = now - lastMove > IDLE_AFTER
    const ease = 1 - Math.exp(-delta * 4) // frame-rate independent smoothing

    // Target pose: follow the pointer, or sway slowly when idle.
    const targetY = idle ? Math.sin(t * 0.35) * 0.5 : x * 0.7
    const targetX = idle ? Math.sin(t * 0.5) * 0.04 : y * 0.22
    const targetZ = (idle ? Math.sin(t * 0.9) * 0.06 : -x * 0.08)

    // Hop: a short jump with one full turn.
    const p = MathUtils.clamp((now - hopStart) / HOP_DURATION, 0, 1)
    const hopping = p > 0 && p < 1
    const spin = hopping ? (1 - Math.pow(1 - p, 3)) * Math.PI * 2 : 0

    swing.current.rotation.y = MathUtils.lerp(swing.current.rotation.y, targetY, ease)
    swing.current.rotation.x = MathUtils.lerp(swing.current.rotation.x, targetX, ease)
    swing.current.rotation.z = MathUtils.lerp(swing.current.rotation.z, targetZ, ease)
    lift.current.position.y = hopping ? Math.sin(p * Math.PI) * 0.18 : 0
    lift.current.rotation.y = spin
  })

  const hop = (event) => {
    event.stopPropagation()
    if (!animate) return
    const now = performance.now() / 1000
    if (now - input.current.hopStart > HOP_DURATION) input.current.hopStart = now
  }
  const setCursor = (value) => () => { gl.domElement.style.cursor = value }

  return <group ref={lift}>
    <group ref={swing} position={pivot}
      onClick={hop}
      onPointerOver={setCursor(animate ? 'pointer' : 'default')}
      onPointerOut={setCursor('default')}>
      {children}
    </group>
  </group>
}
