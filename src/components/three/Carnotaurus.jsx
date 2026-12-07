import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { AnimationMixer, Box3, LoopOnce, LoopRepeat, MathUtils, NearestFilter, Vector3 } from 'three'

// Nugget, the Carnotaurus (model by Tomoe_512, see docs/CREDITS.md), and the meat it eats.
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
// Size on screen and how far it can be turned by dragging: measured together over every
// animation (lying down reaches furthest) so no pose is cut off in the square stage.
const DINO_HEIGHT = 1.52
const MAX_TURN = Math.PI / 4 // 45° each way
// Resting 3/4 view and a shift that puts the turning
// axis in the middle of the body, so the tail and the lying head swing evenly.
const BASE_YAW = -1.05
const PIVOT_SHIFT = -0.22
// Radians per stage width dragged: about 40% of the stage reaches the 45° limit.
const DRAG_SPEED = 2
// How far above the head bone the name tag sits (scene units): just over the crest.
const TAG_ABOVE_HEAD = 0.64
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

// command: { name: 'eat' | 'pet' | 'rest', id } — a new id runs the command.
// onStatus('idle' | 'busy' | 'resting') tells the buttons what the dinosaur is doing.
export default function Carnotaurus({ command, animate = true, onStatus, feet, tagRef }) {
  const { scene, animations } = useGLTF(DINO_URL)
  const body = useRef()
  const { gl, invalidate, camera, size } = useThree()
  // The name tag follows the head (GLTF drops the dot from the bone name "head.x").
  const head = useMemo(() => scene.getObjectByName('headx'), [scene])
  const tag = useRef({ x: 0, y: 0, placed: false, point: new Vector3() })
  // Own mixer (instead of drei's useAnimations) so the time step can be capped: after the
  // scene has been off screen or idle on demand, one huge step would skip a whole animation.
  const mixer = useMemo(() => new AnimationMixer(scene), [scene])
  const actions = useMemo(() => Object.fromEntries(animations.map((clip) => [clip.name, mixer.clipAction(clip)])), [animations, mixer])
  useEffect(() => () => mixer.stopAllAction(), [mixer])
  const state = useRef({ current: null, phase: 'idle', pending: null, settleUntil: 0 })
  const meatVisible = useRef(false)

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

  // Drag (mouse or touch) anywhere on the stage to turn Nugget, up to 45° each way. He stays
  // where he is left. Vertical swipes still scroll the page on touch screens.
  const turn = useRef({ target: 0, dragging: null })
  useEffect(() => {
    const el = gl.domElement
    el.style.touchAction = 'pan-y'
    el.style.cursor = 'grab'
    const onDown = (event) => {
      if (event.button !== 0) return
      turn.current.dragging = { id: event.pointerId, x: event.clientX, from: turn.current.target }
      el.setPointerCapture(event.pointerId)
      el.style.cursor = 'grabbing'
    }
    const onMove = (event) => {
      const drag = turn.current.dragging
      if (!drag || drag.id !== event.pointerId) return
      const dx = (event.clientX - drag.x) / el.getBoundingClientRect().width
      turn.current.target = MathUtils.clamp(drag.from + dx * DRAG_SPEED, -MAX_TURN, MAX_TURN)
      invalidate()
    }
    const onEnd = (event) => {
      if (turn.current.dragging?.id !== event.pointerId) return
      turn.current.dragging = null
      el.style.cursor = 'grab'
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onEnd)
    el.addEventListener('pointercancel', onEnd)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onEnd)
      el.removeEventListener('pointercancel', onEnd)
      el.style.cursor = ''
    }
  }, [gl, invalidate])

  useFrame((_, delta) => {
    mixer.update(Math.min(delta, 1 / 20))
    const s = state.current
    // The meat goes once the head comes back up.
    if (s.phase === 'eat' && actions.Eat?.time > EAT_BITE) meatVisible.current = false
    if (body.current) {
      const target = turn.current.target
      const r = body.current.rotation
      // Smooth follow; with reduced motion, jump straight to where it was dragged.
      r.y = animate ? MathUtils.damp(r.y, target, 12, delta) : target
      if (!animate && Math.abs(r.y - target) > 1e-4) invalidate()
    }
    // Name tag: a point above the head, projected to the stage, kept inside it.
    const el = tagRef?.current
    if (el && head) {
      const t = tag.current
      head.getWorldPosition(t.point)
      t.point.y += TAG_ABOVE_HEAD
      t.point.project(camera)
      const w = el.offsetWidth, h = el.offsetHeight
      const x = MathUtils.clamp((t.point.x + 1) / 2 * size.width, w / 2 + 4, size.width - w / 2 - 4)
      const y = MathUtils.clamp((1 - t.point.y) / 2 * size.height, h + 4, size.height - 4)
      const smooth = animate && t.placed
      t.x = smooth ? MathUtils.damp(t.x, x, 10, delta) : x
      t.y = smooth ? MathUtils.damp(t.y, y, 10, delta) : y
      t.placed = true
      el.style.transform = `translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px) translate(-50%, -100%)`
      el.style.opacity = '1'
    }
    // Reduced motion renders on demand: keep frames coming only while something moves.
    if (!animate && ((s.phase !== 'idle' && s.phase !== 'resting') || performance.now() / 1000 < s.settleUntil)) invalidate()
  })

  const scale = DINO_HEIGHT / MODEL_HEIGHT

  return <group position={feet} rotation={[0, BASE_YAW, 0]}>
    <group ref={body}>
      <group scale={scale} position={[-MODEL_CENTER_X * scale + PIVOT_SHIFT, 0, 0]}>
        <primitive object={scene} />
        <Meat visible={meatVisible} />
      </group>
    </group>
  </group>
}

useGLTF.preload(DINO_URL)
useGLTF.preload(MEAT_URL)
