// Canvas effects: twinkling sky (back canvas) and fireworks/confetti (front canvas).
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const rand = (a, b) => a + Math.random() * (b - a)
const pick = (a) => a[Math.floor(Math.random() * a.length)]
const GOLD = ['#ffe9b0', '#ffd27a', '#fff6dc']
const PARTY = ['#ffd27a', '#fff1cf', '#f0a04b', '#e58bd0', '#a884f3', '#ef7f6d']

let back, front, W = 0, H = 0, raf = 0, last = 0
let stars = [], bits = [], shells = [], lamps = []

function resize() {
  W = innerWidth
  H = innerHeight
  const dpr = Math.min(devicePixelRatio || 1, 2)
  for (const c of [back, front]) {
    c.canvas.width = W * dpr
    c.canvas.height = H * dpr
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  const n = Math.min(320, Math.round((W * H) / 2500))
  stars = Array.from({ length: n }, (_, i) => ({
    x: Math.random() * W, y: Math.random() * H,
    r: i % 4 ? rand(0.4, 1.2) : rand(2.5, 5.5), cross: i % 4 === 0,
    p: rand(0, 6.3), s: rand(0.5, 1.8), v: rand(1, 5),
  }))
}

function spark(x, y, vx, vy, color, life = 1.5) {
  bits.push({ k: 's', x, y, vx, vy, color, life, max: life, g: 45, drag: 1.7 })
}

function burst(x, y, shape = 'sphere', colors = GOLD) {
  const n = calm ? 24 : 90
  const R = Math.min(W, 520) * 0.5
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    if (shape === 'heart') {
      const hx = 16 * Math.sin(a) ** 3
      const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))
      spark(x, y, (hx / 16) * R, (hy / 16) * R, pick(colors), 1.9)
    } else {
      const s = shape === 'ring' ? R * rand(0.94, 1.04) : R * Math.sqrt(Math.random()) * 1.15
      spark(x, y, Math.cos(a) * s, Math.sin(a) * s, pick(colors), rand(1.2, 2))
    }
  }
}

// Shell rises from the bottom, then bursts at (fx, fy) given as screen fractions.
function launch(fx, fy, shape, colors, done) {
  shells.push({ x: fx * W, y: H + 10, ty: fy * H, shape, colors, done })
}

function confetti(x, y, n = 130, power = 1) {
  if (calm) n = Math.round(n / 4)
  for (let i = 0; i < n; i++) {
    const a = rand(-Math.PI * 0.85, -Math.PI * 0.15)
    const s = rand(250, 950) * power
    const life = rand(2.6, 4.6)
    bits.push({
      k: i % 11 ? 'c' : 'r', x, y, vx: Math.cos(a) * s * 0.6, vy: Math.sin(a) * s,
      color: pick(PARTY), life, max: life, g: 420, drag: 1.9,
      w: rand(4, 8), h: rand(3, 6), rot: rand(0, 6), vr: rand(-7, 7),
    })
  }
}

function lanterns(n = 12) {
  for (let i = 0; i < n; i++) {
    lamps.push({ x: Math.random() * W, y: H + rand(10, H * 0.8), s: rand(6, 14), v: rand(35, 80), p: rand(0, 6) })
  }
}

function frame(now) {
  raf = requestAnimationFrame(frame)
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  const t = now / 1000

  back.clearRect(0, 0, W, H)
  for (const s of stars) {
    if (!calm) { s.y -= s.v * dt; if (s.y < -6) { s.y = H + 6; s.x = Math.random() * W } }
    back.globalAlpha = 0.2 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.s + s.p))
    back.fillStyle = '#ffe2a3'
    back.beginPath()
    if (s.cross) {
      const q = s.r * 0.14
      back.moveTo(s.x, s.y - s.r); back.lineTo(s.x + q, s.y - q); back.lineTo(s.x + s.r, s.y); back.lineTo(s.x + q, s.y + q)
      back.lineTo(s.x, s.y + s.r); back.lineTo(s.x - q, s.y + q); back.lineTo(s.x - s.r, s.y); back.lineTo(s.x - q, s.y - q)
    } else back.arc(s.x, s.y, s.r, 0, 6.3)
    back.fill()
  }
  back.globalAlpha = 0.85
  for (const l of lamps) {
    l.y -= l.v * dt
    const x = l.x + Math.sin(t + l.p) * 10
    const halo = back.createRadialGradient(x, l.y, 0, x, l.y, l.s * 3)
    halo.addColorStop(0, 'rgba(255,170,70,.35)'); halo.addColorStop(1, 'rgba(255,170,70,0)')
    back.fillStyle = halo
    back.fillRect(x - l.s * 3, l.y - l.s * 3, l.s * 6, l.s * 6)
    const body = back.createLinearGradient(0, l.y - l.s, 0, l.y + l.s)
    body.addColorStop(0, '#f39a45'); body.addColorStop(1, '#fff0b5')
    back.fillStyle = body
    back.beginPath(); back.roundRect(x - l.s * 0.7, l.y - l.s, l.s * 1.4, l.s * 2, 2); back.fill()
  }
  lamps = lamps.filter((l) => l.y > -40)
  back.globalAlpha = 1

  front.clearRect(0, 0, W, H)
  shells = shells.filter((s) => {
    s.y -= Math.max(260, (s.y - s.ty) * 2.6) * dt
    spark(s.x + rand(-1, 1), s.y, rand(-8, 8), 30, '#ffe2a3', 0.5)
    if (s.y > s.ty) return true
    burst(s.x, s.y, s.shape, s.colors)
    s.done?.()
    return false
  })
  front.lineCap = 'round'
  for (const b of bits) {
    b.life -= dt
    const d = Math.exp(-b.drag * dt)
    b.vx *= d
    b.vy = b.vy * d + b.g * dt
    b.x += b.vx * dt
    b.y += b.vy * dt
    front.globalAlpha = Math.max(0, Math.min(1, (b.life / b.max) * 1.8))
    if (b.k === 's') {
      front.strokeStyle = b.color
      front.lineWidth = 2
      front.beginPath(); front.moveTo(b.x, b.y); front.lineTo(b.x - b.vx * 0.045, b.y - b.vy * 0.045 - 0.5); front.stroke()
      continue
    }
    b.rot += b.vr * dt
    front.save()
    front.translate(b.x + Math.sin(b.rot) * 5, b.y)
    front.rotate(b.rot * 0.6)
    if (b.k === 'c') {
      front.scale(1, Math.abs(Math.cos(b.rot)) * 0.8 + 0.2)
      front.fillStyle = b.color
      front.fillRect(-b.w / 2, -b.h / 2, b.w, b.h)
    } else {
      front.strokeStyle = b.color
      front.lineWidth = 1.6
      front.beginPath(); front.moveTo(-12, 0); front.bezierCurveTo(-5, -9, 4, 9, 12, -2); front.stroke()
    }
    front.restore()
  }
  front.globalAlpha = 1
  bits = bits.filter((b) => b.life > 0 && b.y < H + 40)
}

function start(backCanvas, frontCanvas) {
  back = backCanvas.getContext('2d')
  front = frontCanvas.getContext('2d')
  resize()
  addEventListener('resize', resize)
  last = performance.now()
  raf = requestAnimationFrame(frame)
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
}

export const PINK = ['#ffb3d9', '#ff8fc4', '#ffe1f0']
export const LILAC = ['#c9b2ff', '#a98bff', '#efe6ff']
export { GOLD, calm }
export default { start, burst, launch, confetti, lanterns }
