import { useEffect, useRef } from "react"

// ============================================================================
// GPU-friendly Canvas 3D segmented cube (27 matte-obsidian subcubes with
// smooth slice turns, specular edge glints, and subtle olive rim lighting).
// Inspired by minimalist dark architectural 3D geometry (zero extra deps).
// ============================================================================

const BASE_HALF = 0.445 // gap between subcubes = 1 - 2*0.445 = 0.11
const SPACING = 1.02

// 6 outward faces of a unit cube in CCW winding (looking from outside).
// Wait: in canvas Y points down, so we check screen-space signed area on projection.
const CUBE_VERTS = [
  [-BASE_HALF, -BASE_HALF, -BASE_HALF], // 0
  [BASE_HALF, -BASE_HALF, -BASE_HALF],  // 1
  [BASE_HALF, BASE_HALF, -BASE_HALF],   // 2
  [-BASE_HALF, BASE_HALF, -BASE_HALF],  // 3
  [-BASE_HALF, -BASE_HALF, BASE_HALF],  // 4
  [BASE_HALF, -BASE_HALF, BASE_HALF],   // 5
  [BASE_HALF, BASE_HALF, BASE_HALF],    // 6
  [-BASE_HALF, BASE_HALF, BASE_HALF],   // 7
]

// Outward normals paired with vertex indices
const CUBE_FACES = [
  { verts: [4, 5, 6, 7], normal: [0, 0, 1] },   // +Z front
  { verts: [1, 0, 3, 2], normal: [0, 0, -1] },  // -Z back
  { verts: [5, 1, 2, 6], normal: [1, 0, 0] },   // +X right
  { verts: [0, 4, 7, 3], normal: [-1, 0, 0] },  // -X left
  { verts: [0, 1, 5, 4], normal: [0, -1, 0] },  // -Y top
  { verts: [7, 6, 2, 3], normal: [0, 1, 0] },   // +Y bottom
]

function matIdentity() {
  return [1, 0, 0, 0, 1, 0, 0, 0, 1]
}

function matMul(a, b) {
  return [
    a[0] * b[0] + a[1] * b[3] + a[2] * b[6],
    a[0] * b[1] + a[1] * b[4] + a[2] * b[7],
    a[0] * b[2] + a[1] * b[5] + a[2] * b[8],
    a[3] * b[0] + a[4] * b[3] + a[5] * b[6],
    a[3] * b[1] + a[4] * b[4] + a[5] * b[7],
    a[3] * b[2] + a[4] * b[5] + a[5] * b[8],
    a[6] * b[0] + a[7] * b[3] + a[8] * b[6],
    a[6] * b[1] + a[7] * b[4] + a[8] * b[7],
    a[6] * b[2] + a[7] * b[5] + a[8] * b[8],
  ]
}

function rotAxis(axis, angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  if (axis === 0) return [1, 0, 0, 0, c, -s, 0, s, c]
  if (axis === 1) return [c, 0, s, 0, 1, 0, -s, 0, c]
  return [c, -s, 0, s, c, 0, 0, 0, 1]
}

function mulVec(m, v) {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ]
}

function normalize(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / len, v[1] / len, v[2] / len]
}

function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function snapInt(n) {
  return Math.round(n)
}

function snapMatrix(m) {
  return m.map((v) => Math.round(v))
}

function createSubcubes() {
  const list = []
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        list.push({ pos: [x, y, z], rot: matIdentity() })
      }
    }
  }
  return list
}

const KEY_LIGHT = normalize([-0.55, -0.72, 0.72])
const RIM_LIGHT = normalize([0.75, 0.42, 0.25])
const VIEW_DIR = [0, 0, 1]
const HALF_KEY = normalize([
  KEY_LIGHT[0] + VIEW_DIR[0],
  KEY_LIGHT[1] + VIEW_DIR[1],
  KEY_LIGHT[2] + VIEW_DIR[2],
])
const HALF_RIM = normalize([
  RIM_LIGHT[0] + VIEW_DIR[0],
  RIM_LIGHT[1] + VIEW_DIR[1],
  RIM_LIGHT[2] + VIEW_DIR[2],
])

export default function CubeBackground3D({
  className = "",
  scale = 1,
  speed = 1,
  interactive = true,
  accentStrength = 1,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const subcubes = createSubcubes()
    let width = 1
    let height = 1
    let dpr = 1

    let rafId = null
    let isVisible = true
    let lastTime = performance.now()

    // Base isometric-like rotation (shows 3 clean faces immediately)
    let rotY = 0.68
    let rotX = 0.56
    let rotZ = 0.08

    // Pointer parallax target & damped current values
    let pointerX = 0
    let pointerY = 0
    let smoothPX = 0
    let smoothPY = 0

    // Slice turn state machine (inspired by Resend's Rubik-style cube motion)
    let activeMove = null
    let pauseTimer = 0.9
    let lastAxis = -1

    function pickNextMove() {
      let axis = Math.floor(Math.random() * 3)
      if (axis === lastAxis) axis = (axis + 1) % 3
      lastAxis = axis
      const layers = [-1, 0, 1]
      const layer = layers[Math.floor(Math.random() * layers.length)]
      const dir = Math.random() < 0.5 ? 1 : -1
      return { axis, layer, dir, progress: 0, duration: 1.05 }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function renderFrame() {
      ctx.clearRect(0, 0, width, height)

      // Camera matrix: subtle continuous drift + damped pointer tilt
      const camMat = matMul(
        rotAxis(2, rotZ),
        matMul(rotAxis(0, rotX + smoothPY * 0.24), rotAxis(1, rotY + smoothPX * 0.28))
      )

      const cx = width * 0.5
      const cy = height * 0.5
      const baseSize = Math.min(width, height) * 0.195 * scale
      const camDist = 9.0

      // Precompute slice rotation if a layer is currently turning
      const sliceMat = activeMove
        ? rotAxis(
            activeMove.axis,
            activeMove.dir * (Math.PI / 2) * easeInOutCubic(activeMove.progress)
          )
        : null

      const facesToDraw = []

      for (let i = 0; i < subcubes.length; i++) {
        const sc = subcubes[i]
        const inSlice = activeMove && sc.pos[activeMove.axis] === activeMove.layer

        const localPos = [
          sc.pos[0] * SPACING,
          sc.pos[1] * SPACING,
          sc.pos[2] * SPACING,
        ]

        const worldCenter = inSlice ? mulVec(sliceMat, localPos) : localPos
        const worldRot = inSlice ? matMul(sliceMat, sc.rot) : sc.rot
        const viewRot = matMul(camMat, worldRot)
        const viewCenter = mulVec(camMat, worldCenter)

        for (let f = 0; f < 6; f++) {
          const face = CUBE_FACES[f]
          const n = mulVec(viewRot, face.normal)

          // Backface culling (camera sits at +Z looking toward origin)
          if (n[2] <= 0.02) continue

          const pts = new Array(4)
          let zSum = 0
          for (let k = 0; k < 4; k++) {
            const v = CUBE_VERTS[face.verts[k]]
            const rv = mulVec(viewRot, v)
            const px = viewCenter[0] + rv[0]
            const py = viewCenter[1] + rv[1]
            const pz = viewCenter[2] + rv[2]
            const pScale = camDist / (camDist - pz)
            pts[k] = [
              cx + px * baseSize * pScale,
              cy + py * baseSize * pScale,
            ]
            zSum += pz
          }

          facesToDraw.push({
            pts,
            z: zSum * 0.25,
            n,
          })
        }
      }

      // Painter's algorithm: farthest first
      facesToDraw.sort((a, b) => a.z - b.z)

      for (let i = 0; i < facesToDraw.length; i++) {
        const { pts, n } = facesToDraw[i]

        const keyDiff = Math.max(0, dot(n, KEY_LIGHT))
        const rimDiff = Math.max(0, dot(n, RIM_LIGHT))
        const specKey = Math.pow(Math.max(0, dot(n, HALF_KEY)), 24)
        const specRim = Math.pow(Math.max(0, dot(n, HALF_RIM)), 14)

        // Matte obsidian-graphite base with restrained olive/sage rim lighting
        const r = Math.min(
          255,
          Math.round(13 + keyDiff * 28 + rimDiff * 11 * accentStrength + specKey * 58 + specRim * 16 * accentStrength)
        )
        const g = Math.min(
          255,
          Math.round(15 + keyDiff * 31 + rimDiff * 19 * accentStrength + specKey * 62 + specRim * 28 * accentStrength)
        )
        const b = Math.min(
          255,
          Math.round(14 + keyDiff * 28 + rimDiff * 12 * accentStrength + specKey * 58 + specRim * 16 * accentStrength)
        )

        ctx.beginPath()
        ctx.moveTo(pts[0][0], pts[0][1])
        ctx.lineTo(pts[1][0], pts[1][1])
        ctx.lineTo(pts[2][0], pts[2][1])
        ctx.lineTo(pts[3][0], pts[3][1])
        ctx.closePath()

        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
        ctx.fill()

        // Crisp metallic bevel edge — catches subtle sage light on key/rim edges
        const edgeAlpha = 0.08 + keyDiff * 0.14 + specKey * 0.28 + rimDiff * 0.12 * accentStrength
        const edgeIsSage = rimDiff > keyDiff * 0.65 && accentStrength > 0
        ctx.strokeStyle = edgeIsSage
          ? `rgba(134, 171, 118, ${Math.min(0.45, edgeAlpha).toFixed(3)})`
          : `rgba(237, 240, 236, ${Math.min(0.28, edgeAlpha).toFixed(3)})`
        ctx.lineWidth = 0.9
        ctx.lineJoin = "round"
        ctx.stroke()
      }
    }

    function step(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      // Smooth pointer parallax easing
      smoothPX += (pointerX - smoothPX) * Math.min(1, dt * 4)
      smoothPY += (pointerY - smoothPY) * Math.min(1, dt * 4)

      // Gentle continuous architectural tumble
      rotY += dt * 0.18 * speed
      rotX += Math.sin(now * 0.00025) * dt * 0.04 * speed

      // Update slice turn animation
      if (activeMove) {
        activeMove.progress += (dt * speed) / activeMove.duration
        if (activeMove.progress >= 1) {
          const finalMat = snapMatrix(
            rotAxis(activeMove.axis, activeMove.dir * (Math.PI / 2))
          )
          for (let i = 0; i < subcubes.length; i++) {
            const sc = subcubes[i]
            if (sc.pos[activeMove.axis] === activeMove.layer) {
              const nextPos = mulVec(finalMat, sc.pos)
              sc.pos = [snapInt(nextPos[0]), snapInt(nextPos[1]), snapInt(nextPos[2])]
              sc.rot = snapMatrix(matMul(finalMat, sc.rot))
            }
          }
          activeMove = null
          pauseTimer = 0.65 + Math.random() * 0.85
        }
      } else {
        pauseTimer -= dt * speed
        if (pauseTimer <= 0) {
          activeMove = pickNextMove()
        }
      }

      renderFrame()

      if (isVisible) {
        rafId = window.requestAnimationFrame(step)
      } else {
        rafId = null
      }
    }

    function onPointerMove(e) {
      if (!interactive) return
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      pointerX = nx
      pointerY = ny
    }

    resize()
    renderFrame()

    const ro = new ResizeObserver(() => {
      resize()
      renderFrame()
    })
    ro.observe(canvas)

    let io = null
    if (!prefersReduced) {
      if (interactive) {
        window.addEventListener("pointermove", onPointerMove, { passive: true })
      }
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          isVisible = entry ? entry.isIntersecting : true
          if (isVisible && rafId === null) {
            lastTime = performance.now()
            rafId = window.requestAnimationFrame(step)
          }
        },
        { threshold: 0 }
      )
      io.observe(canvas)
      rafId = window.requestAnimationFrame(step)
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      if (interactive) window.removeEventListener("pointermove", onPointerMove)
      ro.disconnect()
      if (io) io.disconnect()
    }
  }, [scale, speed, interactive, accentStrength])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  )
}
