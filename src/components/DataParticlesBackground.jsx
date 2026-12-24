import { useEffect, useRef } from "react"

// ============================================================================
// PREMIUM DATA PARTICLES BACKGROUND
// Lightweight HTML5 Canvas visual system:
// - Flowing wave streams biased to the right side & background
// - Soft white, silver, muted blue, and faint violet palette
// - Subtle interconnected filaments and occasional gentle light trails
// - Responsive density & simplified mobile mode
// - Pauses automatically on off-screen scroll or hidden browser tab
// - Respects `prefers-reduced-motion: reduce` (single static frame)
// ============================================================================

const PALETTE = [
  { r: 244, g: 243, b: 239 }, // warm bone white
  { r: 196, g: 196, b: 204 }, // cool graphite silver
  { r: 214, g: 168, b: 110 }, // champagne amber accent
  { r: 181, g: 150, b: 114 }, // muted bronze
]

function pickColor(index) {
  // Restrained weighting: mostly silver/white, muted blue accent, rare violet
  const mod = index % 20
  if (mod < 7) return PALETTE[0]
  if (mod < 13) return PALETTE[1]
  if (mod < 18) return PALETTE[2]
  return PALETTE[3]
}

export default function DataParticlesBackground({
  className = "",
  variant = "hero", // "hero" | "subtle"
  interactive = true,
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

    let width = 1
    let height = 1
    let dpr = 1
    let isMobile = false
    let particles = []
    let trails = []

    let rafId = null
    let isInView = true
    let isTabVisible = !document.hidden
    let startTime = performance.now()
    let lastTime = startTime

    // Softly damped desktop pointer parallax
    let targetPX = 0
    let targetPY = 0
    let smoothPX = 0
    let smoothPY = 0
    let cursorX = -9999
    let cursorY = -9999
    let cursorActive = false

    function seedParticles() {
      isMobile = width < 768
      const baseCount =
        variant === "subtle"
          ? isMobile ? 22 : 42
          : isMobile ? 42 : width < 1120 ? 84 : 118

      particles = []
      for (let i = 0; i < baseCount; i++) {
        // Depth layer: 0 = far, 1 = mid, 2 = near
        const depth = i % 3 === 0 ? 0.45 : i % 3 === 1 ? 0.72 : 1
        // Bias hero particles smoothly toward center-right so left text stays calm
        const u = Math.random()
        const biasedX =
          variant === "hero" && !isMobile
            ? Math.pow(u, 0.72) * width
            : u * width

        const stream = i % 3 // 3 harmonic wave streams
        const color = pickColor(i)

        particles.push({
          x: biasedX,
          y: Math.random() * height,
          baseYRatio: 0.16 + stream * 0.27 + (Math.random() - 0.5) * 0.26,
          vx: (0.012 + Math.random() * 0.016) * (0.65 + depth * 0.65),
          phase: Math.random() * Math.PI * 2,
          amp: (20 + Math.random() * 34) * (isMobile ? 0.65 : 1),
          freq: 0.0022 + Math.random() * 0.0016,
          size: (0.95 + Math.random() * 1.2) * (0.65 + depth * 0.55),
          depth,
          alpha: (0.36 + Math.random() * 0.44) * (variant === "subtle" ? 0.55 : 1),
          color,
        })
      }

      // Occasional subtle gliding light trails (disabled in subtle/mobile modes)
      const trailCount = variant === "hero" && !isMobile ? 4 : 0
      trails = []
      for (let i = 0; i < trailCount; i++) {
        trails.push({
          x: Math.random() * width,
          stream: i % 3,
          speed: 0.08 + Math.random() * 0.07,
          length: 80 + Math.random() * 90,
          phase: Math.random() * Math.PI * 2,
          color: i % 2 === 0 ? PALETTE[2] : PALETTE[3],
        })
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seedParticles()
    }

    function waveY(baseYRatio, x, phase, amp, freq, elapsed) {
      return (
        height * baseYRatio +
        Math.sin(x * freq + elapsed * 0.22 + phase) * amp +
        Math.cos(x * freq * 0.45 - elapsed * 0.14 + phase * 0.5) * (amp * 0.35)
      )
    }

    function render(now) {
      const elapsed = (now - startTime) * 0.001
      ctx.clearRect(0, 0, width, height)

      // Update positions gently along flowing wave currents
      const dt = Math.min(48, Math.max(8, now - lastTime))
      lastTime = now

      if (!prefersReduced) {
        smoothPX += (targetPX - smoothPX) * Math.min(1, dt * 0.0035)
        smoothPY += (targetPY - smoothPY) * Math.min(1, dt * 0.0035)
      }

      const len = particles.length
      const drawCoords = new Array(len)

      for (let i = 0; i < len; i++) {
        const p = particles[i]
        if (!prefersReduced) {
          p.x += p.vx * dt
          if (p.x > width + 24) {
            p.x = -24
          }
        }

        const targetY = waveY(p.baseYRatio, p.x, p.phase, p.amp, p.freq, elapsed)
        let x = p.x + smoothPX * (18 * p.depth)
        let y = targetY + smoothPY * (12 * p.depth)

        // Very subtle cursor deflection on desktop
        if (interactive && !isMobile && cursorActive && !prefersReduced) {
          const dx = x - cursorX
          const dy = y - cursorY
          const distSq = dx * dx + dy * dy
          const radius = 140
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq)
            const pull = (1 - dist / radius) * 10 * p.depth
            x += (dx / dist) * pull
            y += (dy / dist) * pull
          }
        }

        drawCoords[i] = { x, y, p }
      }

      // 1. Subtle interconnected data filaments
      const maxLinkDist = isMobile ? 90 : variant === "subtle" ? 104 : 132
      const maxLinkDistSq = maxLinkDist * maxLinkDist

      ctx.lineWidth = 0.8
      for (let i = 0; i < len; i++) {
        const a = drawCoords[i]
        // Fade filament presence softly toward left edge in Hero for clean typography
        const leftFadeA =
          variant === "hero" && !isMobile
            ? Math.max(0.18, Math.min(1, (a.x / width - 0.12) / 0.45))
            : 1

        for (let j = i + 1; j < len; j++) {
          const b = drawCoords[j]
          const dx = a.x - b.x
          if (dx > maxLinkDist || dx < -maxLinkDist) continue
          const dy = a.y - b.y
          if (dy > maxLinkDist || dy < -maxLinkDist) continue

          const distSq = dx * dx + dy * dy
          if (distSq >= maxLinkDistSq) continue

          const proximity = 1 - Math.sqrt(distSq) / maxLinkDist
          const alpha =
            proximity *
            0.22 *
            Math.min(a.p.depth, b.p.depth) *
            leftFadeA *
            (variant === "subtle" ? 0.65 : 1)

          if (alpha < 0.01) continue

          const isBlue = a.p.color === PALETTE[2] || b.p.color === PALETTE[2]
          const isViolet = a.p.color === PALETTE[3] && b.p.color === PALETTE[3]

          ctx.strokeStyle = isViolet
            ? `rgba(181, 150, 114, ${alpha.toFixed(3)})`
            : isBlue
            ? `rgba(214, 168, 110, ${alpha.toFixed(3)})`
            : `rgba(212, 212, 220, ${(alpha * 0.8).toFixed(3)})`

          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      // 2. Occasional subtle light trails flowing across wave streams
      if (!prefersReduced && trails.length > 0) {
        for (let i = 0; i < trails.length; i++) {
          const t = trails[i]
          t.x += t.speed * dt
          if (t.x - t.length > width + 40) {
            t.x = -60 - Math.random() * 140
          }
          const baseYRatio = 0.2 + t.stream * 0.26
          const headY = waveY(baseYRatio, t.x, t.phase, 26, 0.0028, elapsed)
          const tailX = t.x - t.length
          const tailY = waveY(baseYRatio, tailX, t.phase, 26, 0.0028, elapsed)

          const grad = ctx.createLinearGradient(tailX, tailY, t.x, headY)
          grad.addColorStop(0, `rgba(${t.color.r}, ${t.color.g}, ${t.color.b}, 0)`)
          grad.addColorStop(1, `rgba(${t.color.r}, ${t.color.g}, ${t.color.b}, 0.34)`)

          ctx.strokeStyle = grad
          ctx.lineWidth = 1.25
          ctx.beginPath()
          ctx.moveTo(tailX, tailY)
          const midX = (tailX + t.x) * 0.5
          const midY = waveY(baseYRatio, midX, t.phase, 26, 0.0028, elapsed)
          ctx.quadraticCurveTo(midX, midY, t.x, headY)
          ctx.stroke()

          ctx.fillStyle = `rgba(${t.color.r}, ${t.color.g}, ${t.color.b}, 0.45)`
          ctx.beginPath()
          ctx.arc(t.x, headY, 1.4, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 3. Softly illuminated data points
      for (let i = 0; i < len; i++) {
        const { x, y, p } = drawCoords[i]
        const leftFade =
          variant === "hero" && !isMobile
            ? Math.max(0.24, Math.min(1, (x / width - 0.05) / 0.42))
            : 1
        const alpha = p.alpha * leftFade

        // Very subtle soft halo only on largest foreground nodes (restrained, never neon)
        if (p.depth === 1 && !isMobile && p.size > 1.35) {
          ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${(alpha * 0.14).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(x, y, p.size * 3.1, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(x, y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function loop(now) {
      if (!isInView || !isTabVisible) {
        rafId = null
        return
      }
      render(now)
      rafId = window.requestAnimationFrame(loop)
    }

    function startLoop() {
      if (prefersReduced || rafId !== null || !isInView || !isTabVisible) return
      lastTime = performance.now()
      rafId = window.requestAnimationFrame(loop)
    }

    function onPointerMove(e) {
      if (!interactive || isMobile) return
      const rect = canvas.getBoundingClientRect()
      cursorX = e.clientX - rect.left
      cursorY = e.clientY - rect.top
      cursorActive =
        cursorX >= 0 && cursorX <= width && cursorY >= 0 && cursorY <= height
      targetPX = (e.clientX / window.innerWidth) * 2 - 1
      targetPY = (e.clientY / window.innerHeight) * 2 - 1
    }

    function onPointerLeave() {
      cursorActive = false
    }

    function onVisibilityChange() {
      isTabVisible = !document.hidden
      if (isTabVisible) {
        startLoop()
      } else if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    resize()
    render(performance.now())

    const ro = new ResizeObserver(() => {
      resize()
      render(performance.now())
    })
    ro.observe(canvas)

    let io = null
    if (!prefersReduced) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          isInView = entry ? entry.isIntersecting : true
          if (isInView) {
            startLoop()
          } else if (rafId !== null) {
            window.cancelAnimationFrame(rafId)
            rafId = null
          }
        },
        { threshold: 0 }
      )
      io.observe(canvas)

      document.addEventListener("visibilitychange", onVisibilityChange)
      if (interactive) {
        window.addEventListener("pointermove", onPointerMove, { passive: true })
        window.addEventListener("pointerleave", onPointerLeave, { passive: true })
      }
      startLoop()
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("pointerleave", onPointerLeave)
      }
      ro.disconnect()
      if (io) io.disconnect()
    }
  }, [variant, interactive])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block select-none ${className}`}
    />
  )
}
