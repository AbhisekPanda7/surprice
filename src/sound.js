// Small synthesised sounds, plus optional looping music from src/music/.
const tracks = Object.values(import.meta.glob('./music/*.{mp3,m4a,ogg}', { eager: true, query: '?url', import: 'default' }))
import config from './config.js'

let ctx, master, music, muted = false

// Browsers only allow audio after a tap, so this is called on the first one.
export function unlock() {
  if (ctx || !config.sound) return
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = muted ? 0 : 0.5
  master.connect(ctx.destination)
  if (tracks[0]) {
    music = new Audio(tracks[0])
    music.loop = true
    music.volume = 0.5
    music.muted = muted
    music.play().catch(() => {})
  }
}

export function setMuted(m) {
  muted = m
  if (master) master.gain.value = m ? 0 : 0.5
  if (music) music.muted = m
}

function noise(dur, from, to, vol, type = 'lowpass') {
  if (!ctx) return
  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime
  src.buffer = buf
  f.type = type
  f.frequency.setValueAtTime(from, t)
  f.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  src.connect(f).connect(g).connect(master)
  src.start()
}

function tone(freq, dur, vol, delay = 0) {
  if (!ctx) return
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + delay
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + dur)
}

export const whoosh = () => noise(0.9, 500, 3500, 0.18, 'bandpass')
export const boom = () => noise(1.1, 900, 60, 0.7)
export const pop = () => { noise(0.25, 4000, 300, 0.8); tone(220, 0.15, 0.3) }
export const clink = () => [2093, 3136, 4699].forEach((f, i) => tone(f, 1.6, 0.16 / (i + 1)))
export const chime = () => [659, 880, 1319].forEach((f, i) => tone(f, 1.2, 0.12, i * 0.09))
