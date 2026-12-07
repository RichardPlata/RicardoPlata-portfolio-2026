import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { AnimationMixer, Box3, CanvasTexture, LoopOnce, LoopRepeat, MathUtils, NearestFilter, Vector3 } from 'three'

// Ricardo's Carnotaurus (his own model and animations) and the meat it eats.
// carnotaurus.glb holds five animations, merged from the Blender exports with
// scripts/merge-glb-animations.py: Idle, LieDown (Rest_01), Rest (Rest_02), Pet and Eat.
//
// Meat credit (CC BY 4.0 — attribution required, shown in the footer):
// "Voxel Meat" by Voxels (ZachSoares) — https://sketchfab.com/3d-models/voxel-meat-37411eb003d74182a29707f724bc3a16
export const DINO_URL = '/models/carnotaurus.glb'
export const MEAT_URL = '/models/voxel-meat.glb'

// Model facts, measured from the file (model units; the snout points to +X).
const MODEL_HEIGHT = 1.92
const MODEL_CENTER_X = 0.11
const MEAT_SPOT = [1.4, 0, 0.05] // on the ground where the snout reaches while eating
const MEAT_SIZE = 0.42
const EAT_BITE = 1.45 // seconds into Eat: the head comes back up and the meat is gone

// Transitions (seconds). Longer fades back to Idle keep the return soft.
const FADE_IN = 0.4
const FADE_BACK = 0.65
const FADE_REST = 0.35

// Pixel-art textures stay sharp with nearest filtering and no mipmaps.
function crisp(root) {
  root.traverse((node) => {
    if (!node.isMesh) return
    // The Blender material is fully self-lit (emissive = texture); halve it so the scene light
    // gives the voxels some shading instead of washing the colors out.
    if (node.material?.emissiveMap) {
      node.material.emissiveIntensity = 0.45
      node.material.envMapIntensity = 0.25 // the studio environment would wash the palette out
    }
    for (const key of ['map', 'emissiveMap']) {
      const texture = node.material?.[key]
      if (!texture) continue
      texture.magFilter = NearestFilter
      texture.minFilter = NearestFilter
      texture.generateMipmaps = false
      texture.needsUpdate = true
    }
    node.frustumCulled = false // skinned poses can leave the bind-pose bounds
  })
}

function Meat({ visible }) {
  const { scene } = useGLTF(MEAT_URL)
  const holder = useRef()
  const model = useMemo(() => {
    const root = scene.clone(true) // the cached original stays untouched between visits
    crisp(root)
    const box = new Box3().setFromObject(root)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const scale = MEAT_SIZE / Math.max(size.x, size.y, size.z)
    root.scale.setScalar(scale)
    root.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale)
    return root
  }, [scene])

  // Pops in and shrinks away instead of appearing or vanishing at once.
  useFrame((_, delta) => {
    const node = holder.current
    if (!node) return
    const target = visible.current ? 1 : 0
    const next = MathUtils.damp(node.scale.x, target, 14, delta)
    node.scale.setScalar(next < 0.01 && target === 0 ? 0 : next)
    node.visible = node.scale.x > 0
  })

  return <group ref={holder} position={MEAT_SPOT} scale={0} visible={false}>
    <primitive object={model} />
  </group>
}

// Soft round shadow under the feet (a contact shadow would also darken the island's grass).
function GroundShadow() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 64
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    gradient.addColorStop(0, 'rgba(20, 30, 20, 0.35)')
    gradient.addColorStop(1, 'rgba(20, 30, 20, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 64, 64)
    return new CanvasTexture(canvas)
  }, [])
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.15, 0.02, 0]} scale={[2.6, 1.5, 1]} renderOrder={1}>
    <planeGeometry />
    <meshBasicMaterial map={texture} transparent depthWrite={false} />
  </mesh>
}

// command: { name: 'eat' | 'pet' | 'rest', id } — a new id runs the command.
// onStatus('idle' | 'busy' | 'resting') tells the buttons what the dinosaur is doing.
export default function Carnotaurus({ command, animate = true, onStatus, onPet, feet }) {
  const { scene, animations } = useGLTF(DINO_URL)
  const body = useRef()
  const { gl, invalidate } = useThree()
  // Own mixer (instead of drei's useAnimations) so the time step can be capped: after the
  // scene has been off screen or idle on demand, one huge step would skip a whole animation.
  const mixer = useMemo(() => new AnimationMixer(scene), [scene])
  const actions = useMemo(() => Object.fromEntries(animations.map((clip) => [clip.name, mixer.clipAction(clip)])), [animations, mixer])
  useEffect(() => () => mixer.stopAllAction(), [mixer])
  const state = useRef({ current: null, phase: 'idle', pending: null, settleUntil: 0 })
  const meatVisible = useRef(false)
  const pointer = useRef({ x: 0, active: false })

  useMemo(() => crisp(scene), [scene])

  // Plays `name`, cross-fading from whatever is playing now.
  const play = (name, { once = false, reverse = false, fade = FADE_IN } = {}) => {
    const next = actions[name]
    if (!next) return
    const prev = state.current.current
    next.reset()
    next.setLoop(once ? LoopOnce : LoopRepeat, once ? 1 : Infinity)
    next.clampWhenFinished = once
    next.timeScale = reverse ? -1 : 1
    if (reverse) next.time = next.getClip().duration
    next.paused = !animate && name === 'Idle' // reduced motion: Idle holds its first pose
    next.play()
    if (prev && prev !== next) next.crossFadeFrom(prev, fade, false)
    state.current.current = next
    state.current.settleUntil = performance.now() / 1000 + fade + 0.1
    invalidate()
  }

  const setPhase = (phase) => {
    state.current.phase = phase
    onStatus?.(phase === 'idle' ? 'idle' : phase === 'resting' ? 'resting' : 'busy')
  }

  const run = (name) => {
    const { phase } = state.current
    if (phase === 'resting') {
      // Get up first (LieDown backwards), then do the requested action.
      state.current.pending = name === 'rest' ? null : name
      setPhase('standing')
      play('LieDown', { once: true, reverse: true, fade: FADE_REST })
      return
    }
    if (phase !== 'idle') return // one action at a time
    if (name === 'rest') { setPhase('lying'); play('LieDown', { once: true }); return }
    if (name === 'eat') meatVisible.current = true
    setPhase(name)
    play(name === 'eat' ? 'Eat' : 'Pet', { once: true })
  }

  // Start in Idle; react when a one-shot animation ends.
  useEffect(() => {
    play('Idle', { fade: 0 })
    setPhase('idle')
    const onFinished = () => {
      const s = state.current
      if (s.phase === 'lying') { setPhase('resting'); play('Rest', { fade: FADE_REST }); return }
      if (s.phase === 'standing') {
        const pending = s.pending
        s.pending = null
        play('Idle', { fade: FADE_BACK })
        setPhase('idle')
        if (pending) run(pending)
        return
      }
      if (s.phase === 'eat' || s.phase === 'pet') {
        meatVisible.current = false
        play('Idle', { fade: FADE_BACK })
        setPhase('idle')
      }
    }
    mixer.addEventListener('finished', onFinished)
    return () => mixer.removeEventListener('finished', onFinished)
    // Runs once per loaded model.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mixer])

  useEffect(() => { if (command) run(command.name) }, [command?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  // The body turns a little toward the pointer (not with reduced motion).
  useEffect(() => {
    if (!animate) return undefined
    const onMove = (event) => {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.current.x = MathUtils.clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.9), -1, 1)
      pointer.current.active = true
    }
    const onLeave = () => { pointer.current.active = false }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [animate, gl])

  useFrame((_, delta) => {
    mixer.update(Math.min(delta, 1 / 20))
    const s = state.current
    // The meat goes once the head comes back up.
    if (s.phase === 'eat' && actions.Eat?.time > EAT_BITE) meatVisible.current = false
    if (animate && body.current) {
      const target = pointer.current.active ? pointer.current.x * 0.35 : 0
      body.current.rotation.y = MathUtils.damp(body.current.rotation.y, target, 3, delta)
    }
    // Reduced motion renders on demand: keep frames coming only while something moves.
    if (!animate && ((s.phase !== 'idle' && s.phase !== 'resting') || performance.now() / 1000 < s.settleUntil)) invalidate()
  })

  const scale = 1.45 / MODEL_HEIGHT
  const setCursor = (value) => () => { gl.domElement.style.cursor = value }

  // Size and framing checked over every animation (lying down reaches furthest) so no pose is cut off.
  return <group position={feet} rotation={[0, -0.9, 0]}>
    <group ref={body}>
      <group scale={scale} position={[-MODEL_CENTER_X * scale, 0, 0]}
        onClick={(event) => { event.stopPropagation(); onPet?.() }}
        onPointerOver={setCursor('pointer')} onPointerOut={setCursor('default')}>
        <primitive object={scene} />
        <GroundShadow />
        <Meat visible={meatVisible} />
      </group>
    </group>
  </group>
}

useGLTF.preload(DINO_URL)
useGLTF.preload(MEAT_URL)
