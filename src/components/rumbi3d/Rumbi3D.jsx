// Maskot 3D (Three.js murni) untuk halaman login: karakter prosedural yang bergantian memakai kostum
// tiap mapel, melambai, melompat berputar, lalu menyebar konfeti. Kepalanya mengikuti pointer.
// Portingan dari scene di rumbasha.vercel.app (aset digambar lewat kode, tanpa file model).
import { useEffect, useRef, useState } from 'react'
import {
  MathUtils,
  MeshBasicMaterial,
  PerspectiveCamera,
  Quaternion,
  Vector3,
  WebGLRenderer
} from 'three'

import { CAT_PALETTE, createCat, DEFAULT_WARDROBE } from './cat.js'
import {
  addBubble,
  CAT_ARMS_REST,
  CAT_ARMS_WAVE,
  CAT_LOOKS,
  createDolphin,
  DOLPHIN_ARMS_REST,
  DOLPHIN_ARMS_WAVE,
  DOLPHIN_LOOKS,
  DOLPHIN_PALETTE,
  makeSparkle
} from './looks.js'
import { createStage } from './stage.js'

const SUBJECTS = ['matematika', 'ipa', 'b-inggris', 'b-indonesia', 'ips']
const SIDES = ['left', 'right']
const DEG = Math.PI / 180
const STEP_SECONDS = 7 // satu kostum/gerakan per 7 detik
const SPARKLES = 16

const smoothstep = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
const easeInOutCubic = (t) =>
  t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
const lerp = (a, b, t) => a + (b - a) * t

// Beda kucing dan lumba-lumba; semua gerakan lain sama.
const RIGS = {
  kucing: {
    label: 'Rumbi, maskot kucing oranye Rumbasha',
    create: createCat,
    base: { ...DEFAULT_WARDROBE, arms: { right: CAT_ARMS_WAVE } },
    wave: CAT_ARMS_WAVE,
    rest: CAT_ARMS_REST,
    looks: CAT_LOOKS,
    prepareLook: (look) => ({ ...look, legs: undefined }),
    greet: (rig) => addBubble(rig, 'Halo!'),
    confetti: CAT_PALETTE.main,
    burstFrom: new Vector3(0, 6.2, 1.2),
    defaultMouth: 'smile',
    byeFace: ['sleep', 'smile'],
    focus: new Vector3(0, 7, 0),
    frame: [7.3, 5.4]
  },
  lumba: {
    label: 'Maskot lumba-lumba Rumbasha',
    create: createDolphin,
    base: { arms: { right: DOLPHIN_ARMS_WAVE } },
    wave: DOLPHIN_ARMS_WAVE,
    rest: DOLPHIN_ARMS_REST,
    looks: DOLPHIN_LOOKS,
    prepareLook: (look) => look,
    greet: (rig) => addBubble(rig, 'Halo!', new Vector3(4, 11.4, 1.4)),
    confetti: DOLPHIN_PALETTE.blue,
    burstFrom: new Vector3(0, 6.6, 2.2),
    defaultMouth: 'open',
    byeFace: ['happy', 'smile'],
    focus: new Vector3(0, 6.6, 0),
    frame: [7.1, 5.4]
  }
}

/** Satu langkah pertunjukan: kostum + properti yang dipegang/melayang untuk satu mapel. */
function createStep(figure, config, look, extras) {
  for (const side of SIDES)
    figure.arms[side].quaternion.copy(figure.armQuat(side, look.arms?.[side]))
  figure.root.updateMatrixWorld(true)
  const figureBefore = new Set(figure.figure.children)
  const rootBefore = new Set(figure.root.children)
  extras?.(figure)
  const held = figure.figure.children.filter((o) => !figureBefore.has(o))
  const floating = figure.root.children.filter((o) => !rootBefore.has(o))
  const hand = look.arms?.right ? figure.hands.right : figure.hands.left
  for (const o of held) hand.attach(o)
  for (const o of [...held, ...floating]) {
    o.userData.s0 = o.scale.clone()
    o.userData.y0 = o.position.y
    o.visible = false
  }
  for (const side of SIDES) figure.arms[side].quaternion.identity()
  const target = {
    left: figure.armQuat('left', look.arms?.left),
    right: figure.armQuat('right', look.arms?.right)
  }
  const waving = look.arms?.right?.reach === config.wave.reach ? 'right' : undefined
  const free = waving
    ? undefined
    : look.arms?.left
      ? look.arms?.right
        ? undefined
        : 'right'
      : 'left'
  return { look, target, free, held, floating, waving }
}

function createShow(config, { calm = false } = {}) {
  // Salinan, karena create* boleh memodifikasi objek yang diberikan
  const base = { ...config.base, arms: { ...config.base.arms } }
  const figure = config.create(base, { wardrobe: true })
  const idle = { left: new Quaternion(), right: new Quaternion() }

  const steps = [
    createStep(figure, config, base, config.greet),
    ...SUBJECTS.map((subject) => {
      const { look, extras } = config.looks[subject]
      return createStep(figure, config, config.prepareLook(look), extras)
    })
  ]
  figure.setLook(steps[0].look)

  const colors = ['#F6C343', '#FFFFFF', '#7C70E0', config.confetti]
  const sparkles = Array.from({ length: SPARKLES }, (_, i) => {
    const sparkle = makeSparkle(
      figure,
      0.5,
      figure.kit.keep(new MeshBasicMaterial({ color: colors[i % 4], toneMapped: false })),
      4,
      0.35
    )
    const angle = (i / SPARKLES) * Math.PI * 2 + (i % 3) * 0.2
    sparkle.userData.dir = new Vector3(
      Math.cos(angle),
      0.9 * Math.sin(angle) + 0.15,
      0.4 + (i % 2) * 0.4
    ).normalize()
    sparkle.userData.dist = 3.2 + (i % 4) * 0.6
    sparkle.visible = false
    figure.root.add(sparkle)
    return sparkle
  })

  const restPose = {
    left: figure.armQuat('left', config.rest),
    right: figure.armQuat('right', config.rest)
  }
  const wavePose = {
    left: figure.armQuat('left', config.wave),
    right: figure.armQuat('right', config.wave)
  }
  const wiggle = new Quaternion()
  const axisZ = new Vector3(0, 0, 1)
  const pose = new Quaternion()
  const blink = { next: 1.5 }
  let lastStep = -1
  let applied = true
  let lastTime = 0
  let faceKey = ''
  let burstStart = -10

  const setFace = (eyes, mouth) => {
    const key = `${eyes}|${mouth}`
    if (key !== faceKey) {
      figure.setFace(eyes, mouth)
      faceKey = key
    }
  }

  const update = (elapsed, pointer = { x: 0, y: 0 }) => {
    const time = calm ? 1.2 + Math.min(elapsed, 0.6) : elapsed
    const dt = calm ? 1 / 60 : Math.min(0.05, Math.max(0, time - lastTime))
    lastTime = time

    const count = steps.length
    const index = Math.floor(time / STEP_SECONDS) % count
    const local = time % STEP_SECONDS
    const step = steps[index]
    if (index !== lastStep) {
      lastStep = index
      applied = false
    }

    // Lompat berputar di detik 0–1.5, lalu kostum berganti di puncaknya
    const phase = local / 1.5
    const jump = phase > 0.18 && phase < 0.82 ? (phase - 0.18) / (0.82 - 0.18) : +(phase >= 0.82)
    const lift = phase > 0.18 && phase < 0.82 ? Math.sin(Math.PI * jump) : 0
    let squash = 0
    if (phase < 0.18) squash = -0.09 * Math.sin((Math.PI / 2) * (phase / 0.18))
    else if (phase < 0.3) squash = lerp(-0.09, 0.06, smoothstep((phase - 0.18) / 0.12))
    else if (phase < 0.82) squash = 0.06 * (1 - smoothstep((phase - 0.18 - 0.12) / 0.3))
    else if (phase < 1) squash = -0.08 * Math.sin(((phase - 0.82) / (1 - 0.82)) * Math.PI)
    else if (local < 2)
      squash = 0.025 * Math.sin(((local - 1.5) / 0.5) * Math.PI) * (1 - (local - 1.5) / 0.5)
    const spin = phase < 1 ? 2 * Math.PI * easeInOutCubic(jump) : 0

    if (!applied && jump >= 0.5) {
      for (const s of steps) for (const o of [...s.held, ...s.floating]) o.visible = false
      figure.setLook(step.look)
      faceKey = ''
      for (const o of [...step.held, ...step.floating]) {
        o.visible = true
        o.scale.setScalar(1e-4)
      }
      if (!calm) burstStart = time
      applied = true
    }

    const previous = steps[(index - 1 + count) % count]
    const ease = easeInOutCubic(Math.min(1, phase))
    const turn =
      lerp((previous.look.body?.turn ?? 0) * 0.6, (step.look.body?.turn ?? 0) * 0.6, ease) * DEG
    figure.figure.position.y = 0.95 * lift
    figure.figure.rotation.y = turn + spin
    figure.figure.rotation.z =
      -lerp((previous.look.body?.lean ?? 0) * 0.6, (step.look.body?.lean ?? 0) * 0.6, ease) * DEG
    figure.figure.scale.set(1 - 0.6 * squash, 1 + squash, 1 - 0.6 * squash)

    const armsUp = local >= 1.4
    const freeWave = local > 3.7 && local < 5.3
    for (const side of SIDES) {
      const sign = side === 'left' ? -1 : 1
      if (!armsUp) pose.copy(restPose[side])
      else if (step.waving === side)
        pose
          .copy(step.target[side])
          .multiply(wiggle.setFromAxisAngle(axisZ, 0.28 * sign * Math.sin(9 * time)))
      else if (freeWave && step.free === side)
        pose
          .copy(wavePose[side])
          .multiply(wiggle.setFromAxisAngle(axisZ, 0.28 * sign * Math.sin(9 * time)))
      else pose.copy(step.look.arms?.[side] ? step.target[side] : idle[side])
      figure.arms[side].quaternion.slerp(pose, 1 - Math.exp(-dt * (armsUp ? 6 : 4.5)))
    }

    const head = step.look.head ?? {}
    const tilt =
      -(head.tilt ?? 0) * DEG +
      (local > 2.3 && local < 3.5 ? 0.12 * Math.sin(((local - 2.3) * Math.PI) / 1.2) : 0)
    const nod = (head.nod ?? 0) * DEG + pointer.x
    const yaw = (head.turn ?? 0) * DEG + 0.6 * pointer.y
    const rot = figure.head.rotation
    const follow = 1 - Math.exp(-(6 * dt))
    rot.set(
      rot.x + (nod - rot.x) * follow,
      rot.y + (yaw - rot.y) * follow,
      rot.z + (tilt + 0.03 * Math.sin(0.9 * time) - rot.z) * follow
    )
    figure.body.scale.y = 1 + 0.006 * Math.sin(1.8 * time)

    const eyes = step.look.eyes ?? 'open'
    const mouth = step.look.mouth ?? config.defaultMouth
    if (local > 2.3 && local < 3.5) setFace('happy', 'open')
    else if (local > 5.5 && local < 6.2) setFace(...config.byeFace)
    else setFace(eyes, mouth)

    if (time > blink.next + 0.16) blink.next = time + 2.2 + 2.5 * Math.random()
    const since = time - blink.next
    const blinkScale =
      since >= 0 && since < 0.16 ? Math.max(0.08, Math.abs(since - 0.08) / 0.08) : 1
    for (const eye of figure.eyes) eye.scale.y = eye.userData.baseScaleY * blinkScale

    // Properti muncul membal satu per satu, lalu mengecil di akhir langkah
    const fade = 1 - smoothstep((local - 6.45) / 0.35)
    ;[...step.held, ...step.floating].forEach((o, i) => {
      if (!o.visible) return
      const a = (local - 1.5 - 0.05 - 0.08 * i) / 0.45
      const pop = a <= 0 ? 0 : a >= 1 ? 1 : 1 + 2.9 * (a - 1) ** 3 + 1.9 * (a - 1) ** 2
      o.scale.copy(o.userData.s0).multiplyScalar(Math.max(1e-4, pop * fade))
      if (step.floating.includes(o)) o.position.y = o.userData.y0 + 0.12 * Math.sin(2.2 * time + i)
    })

    const burst = (time - burstStart) / 1.1
    for (const o of sparkles) {
      o.visible = burst >= 0 && burst < 1
      if (!o.visible) continue
      o.position
        .copy(config.burstFrom)
        .addScaledVector(o.userData.dir, o.userData.dist * smoothstep(burst))
      o.scale.setScalar(Math.max(1e-4, Math.sin(Math.PI * Math.sqrt(burst)) * (1 - 0.3 * burst)))
      o.rotation.z = 4 * time
    }
  }

  return { figure, update, dispose: () => figure.dispose() }
}

export default function Rumbi3D({ mascot = 'kucing', className = '', fallback = null }) {
  const host = useRef(null)
  const [failed, setFailed] = useState(false)
  const config = RIGS[mascot] ?? RIGS.kucing

  useEffect(() => {
    const el = host.current
    if (!el) return

    let renderer
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      // WebGL tidak tersedia: tampilkan gambar statis
      queueMicrotask(() => setFailed(true))
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0, 0)
    Object.assign(renderer.domElement.style, { display: 'block', width: '100%', height: '100%' })
    el.appendChild(renderer.domElement)

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stage = createStage(renderer, { shadowOpacity: 0.16 })
    const show = createShow(RIGS[mascot] ?? RIGS.kucing, { calm })
    stage.scene.add(show.figure.root)

    const camera = new PerspectiveCamera(26, 1, 0.1, 200)
    const { focus, frame } = RIGS[mascot] ?? RIGS.kucing
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      // Jarak kamera supaya figur selalu muat, apa pun rasio kotaknya
      const tan = Math.tan(MathUtils.degToRad(camera.fov / 2))
      const distance = Math.max(frame[0] / tan, frame[1] / (tan * camera.aspect))
      camera.position.set(0, focus.y + 0.045 * distance, distance)
      camera.lookAt(focus)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(el)

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (e) => {
      pointer.y = (e.clientX / window.innerWidth - 0.5) * 0.9
      pointer.x = (e.clientY / window.innerHeight - 0.5) * 0.25
    }
    if (!calm) window.addEventListener('pointermove', onPointerMove)

    // Berhenti merender saat di luar layar atau tab tersembunyi
    let visible = true
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    visibility.observe(el)

    const start = performance.now()
    let frameId = 0
    const loop = () => {
      frameId = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      show.figure.root.rotation.y += (0.25 + 0.4 * pointer.y - show.figure.root.rotation.y) * 0.05
      show.update((performance.now() - start) / 1000, pointer)
      renderer.render(stage.scene, camera)
    }
    loop()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      resizeObserver.disconnect()
      visibility.disconnect()
      show.dispose()
      stage.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [mascot])

  if (failed) return fallback
  return <div ref={host} className={className} role="img" aria-label={config.label} />
}
