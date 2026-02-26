/* ═══════════════════════════════════════════════════════════
   Chain Reaction Particle Network — Background Animation
   ═══════════════════════════════════════════════════════════ */
;(function () {
  'use strict'

  const canvas = document.getElementById('particleCanvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  /* ── Config ── */
  const CFG = {
    particleCount: 80,
    connectionDist: 150,
    speed: 0.3,
    dotMin: 1,
    dotMax: 2.5,
    pulseSpeed: 0.015,
    chainReactionRadius: 200,
    chainReactionDecay: 0.96,
    lineColor: [232, 184, 61],   // gold
    dotColor: [240, 238, 245],   // text
    accentColor: [99, 102, 241], // accent purple
    mouseRadius: 180,
  }

  let W, H, particles = [], mouse = { x: -999, y: -999 }, dpr = 1

  /* ── Resize ── */
  function resize () {
    dpr = window.devicePixelRatio || 1
    W = window.innerWidth
    H = window.innerHeight
    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  /* ── Particle class ── */
  class Particle {
    constructor () {
      this.reset()
    }
    reset () {
      this.x = Math.random() * W
      this.y = Math.random() * H
      this.vx = (Math.random() - 0.5) * CFG.speed * 2
      this.vy = (Math.random() - 0.5) * CFG.speed * 2
      this.radius = CFG.dotMin + Math.random() * (CFG.dotMax - CFG.dotMin)
      this.baseRadius = this.radius
      this.pulse = Math.random() * Math.PI * 2
      this.energy = 0 // chain reaction energy 0-1
      this.alpha = 0.2 + Math.random() * 0.5
    }
    update () {
      this.x += this.vx
      this.y += this.vy
      this.pulse += CFG.pulseSpeed

      // Subtle pulse
      this.radius = this.baseRadius + Math.sin(this.pulse) * 0.5

      // Chain reaction glow decay
      this.energy *= CFG.chainReactionDecay

      // Bounce off edges softly
      if (this.x < 0) { this.x = 0; this.vx *= -1 }
      if (this.x > W) { this.x = W; this.vx *= -1 }
      if (this.y < 0) { this.y = 0; this.vy *= -1 }
      if (this.y > H) { this.y = H; this.vy *= -1 }

      // Mouse repulsion
      const dx = this.x - mouse.x
      const dy = this.y - mouse.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < CFG.mouseRadius) {
        const force = (1 - dist / CFG.mouseRadius) * 0.02
        this.vx += dx * force
        this.vy += dy * force
        // Trigger chain reaction from mouse
        this.energy = Math.max(this.energy, (1 - dist / CFG.mouseRadius) * 0.8)
      }

      // Limit speed
      const spd = Math.sqrt(this.vx * this.vx + this.vy * this.vy)
      if (spd > CFG.speed * 3) {
        this.vx = (this.vx / spd) * CFG.speed * 3
        this.vy = (this.vy / spd) * CFG.speed * 3
      }
    }
    draw () {
      const e = this.energy
      // Blend between dim white and energized gold/accent
      const r = lerp(CFG.dotColor[0], CFG.lineColor[0], e)
      const g = lerp(CFG.dotColor[1], CFG.lineColor[1], e)
      const b = lerp(CFG.dotColor[2], CFG.lineColor[2], e)
      const a = this.alpha + e * 0.5

      ctx.beginPath()
      ctx.arc(this.x, this.y, this.radius + e * 2, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${r|0},${g|0},${b|0},${a})`
      ctx.fill()

      // Glow when energized
      if (e > 0.1) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius + e * 8, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${CFG.lineColor[0]},${CFG.lineColor[1]},${CFG.lineColor[2]},${e * 0.12})`
        ctx.fill()
      }
    }
  }

  function lerp (a, b, t) { return a + (b - a) * t }

  /* ── Chain reaction propagation ── */
  function propagateChain () {
    for (let i = 0; i < particles.length; i++) {
      if (particles[i].energy < 0.15) continue
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < CFG.chainReactionRadius) {
          const spread = particles[i].energy * (1 - dist / CFG.chainReactionRadius) * 0.3
          if (spread > particles[j].energy) {
            particles[j].energy = Math.min(1, spread)
          }
        }
      }
    }
  }

  /* ── Draw connections ── */
  function drawConnections () {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist > CFG.connectionDist) continue

        const alpha = (1 - dist / CFG.connectionDist)
        const energy = Math.max(particles[i].energy, particles[j].energy)

        // Energized lines glow gold, normal lines are subtle white
        const r = lerp(255, CFG.lineColor[0], energy)
        const g = lerp(255, CFG.lineColor[1], energy)
        const b = lerp(255, CFG.lineColor[2], energy)
        const lineAlpha = alpha * (0.04 + energy * 0.25)

        ctx.beginPath()
        ctx.moveTo(particles[i].x, particles[i].y)
        ctx.lineTo(particles[j].x, particles[j].y)
        ctx.strokeStyle = `rgba(${r|0},${g|0},${b|0},${lineAlpha})`
        ctx.lineWidth = 0.5 + energy * 1.5
        ctx.stroke()
      }
    }
  }

  /* ── Random chain bursts ── */
  let burstTimer = 0
  function randomBurst () {
    burstTimer++
    if (burstTimer > 180) { // Every ~3 seconds at 60fps
      burstTimer = 0
      const idx = Math.floor(Math.random() * particles.length)
      particles[idx].energy = 0.8
    }
  }

  /* ── Animation loop ── */
  function animate () {
    ctx.clearRect(0, 0, W, H)

    randomBurst()
    propagateChain()
    drawConnections()

    for (const p of particles) {
      p.update()
      p.draw()
    }

    requestAnimationFrame(animate)
  }

  /* ── Init ── */
  function init () {
    resize()
    particles = []
    for (let i = 0; i < CFG.particleCount; i++) {
      particles.push(new Particle())
    }
    animate()
  }

  /* ── Events ── */
  window.addEventListener('resize', () => {
    resize()
    // Adjust particle count on mobile
    const targetCount = W < 768 ? 40 : 80
    while (particles.length > targetCount) particles.pop()
    while (particles.length < targetCount) particles.push(new Particle())
  })

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX
    mouse.y = e.clientY
  })

  window.addEventListener('mouseleave', () => {
    mouse.x = -999
    mouse.y = -999
  })

  // Click to trigger chain reaction burst
  window.addEventListener('click', e => {
    for (const p of particles) {
      const dx = p.x - e.clientX
      const dy = p.y - e.clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < CFG.chainReactionRadius) {
        p.energy = Math.max(p.energy, (1 - dist / CFG.chainReactionRadius))
      }
    }
  })

  init()
})()
