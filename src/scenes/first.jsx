import { useEffect, useState } from 'react'
import c from '../config.js'
import fx, { GOLD, LILAC, PINK } from '../fx.js'
import { boom, chime, whoosh } from '../sound.js'
import { Cta, Hint, Typed, Unroll, useTimeline } from '../ui.jsx'
import { Bow, Lantern, Rocket } from '../art.jsx'

export function Greeting({ next }) {
  const [type, setType] = useState(false)
  const [ready, setReady] = useState(false)
  useTimeline([[1900, () => setType(true)]])
  return (
    <div className="greeting">
      <p className="eyebrow rise">{c.greeting.eyebrow}</p>
      <h1>
        {c.greeting.title.map((l, i) => <span className="mask" key={l}><span style={{ animationDelay: `${0.3 + i * 0.35}s` }}>{l}</span></span>)}
        <em className="name">{c.to}</em>
      </h1>
      <Typed text={c.greeting.text} on={type} glow={false} className="soft" onDone={() => { setReady(true); fx.lanterns(10) }} />
      <Cta show={ready} onClick={() => { chime(); fx.lanterns(14); next() }}>{c.greeting.button}</Cta>
    </div>
  )
}

export function LanternScene({ next }) {
  const [gone, setGone] = useState(false)
  const fly = () => {
    if (gone) return
    setGone(true)
    whoosh()
    setTimeout(() => { fx.burst(innerWidth / 2, innerHeight * 0.2, 'ring', LILAC); boom() }, 1500)
    setTimeout(() => { fx.burst(innerWidth * 0.75, innerHeight * 0.16, 'sphere', GOLD); next() }, 1900)
  }
  return (
    <div className="center">
      <h2 className={`rise ${gone ? 'fade' : ''}`}>{c.lantern.title}</h2>
      <button className={`big-lantern ${gone ? 'fly' : ''}`} onClick={fly} aria-label={c.lantern.hint}><Lantern /></button>
      <Hint show={!gone}>{c.lantern.hint}</Hint>
    </div>
  )
}

export function Letter({ next }) {
  const [step, setStep] = useState(0)
  const [taps, setTaps] = useState(0) // 1 = fast forward, 2 = show everything
  const { title, paragraphs, ps, hint, button } = c.letter
  const n = paragraphs.length
  const speed = [32, 7, 0][taps]
  useEffect(() => {
    const tap = (e) => {
      if (e.type === 'keydown' ? e.repeat || ![' ', 'Enter'].includes(e.key) : e.button !== 0) return
      if (e.target.closest?.('.mute')) return
      setTaps((t) => Math.min(t + 1, 2))
    }
    addEventListener('pointerdown', tap)
    addEventListener('keydown', tap)
    return () => { removeEventListener('pointerdown', tap); removeEventListener('keydown', tap) }
  }, [])
  return (
    <div className="letter">
      <Typed as="h2" text={title} speed={taps ? speed : 45} onDone={() => setStep(1)} />
      {paragraphs.map((p, i) => <Typed key={i} text={p} speed={speed} on={step > i} onDone={() => setStep(i + 2)} />)}
      <Typed text={ps} speed={speed} on={step > n} className="ps" onDone={() => setStep(n + 2)} />
      <Hint show={step <= n + 1}>{hint}</Hint>
      <Cta show={step > n + 1} onClick={() => { chime(); next() }}>{button}</Cta>
    </div>
  )
}

export function Rockets({ next }) {
  const { wishes, hint, button } = c.rockets
  const [fired, setFired] = useState([])
  const [shown, setShown] = useState(-1)
  const [busy, setBusy] = useState(false)
  const fire = (i) => {
    if (busy || fired.includes(i)) return
    const order = fired.length
    setBusy(true)
    setFired([...fired, i])
    whoosh()
    setTimeout(() => {
      fx.burst(innerWidth * (0.3 + 0.2 * i), innerHeight * 0.15, i === 1 ? 'ring' : 'sphere', [GOLD, PINK, LILAC][i])
      boom()
      setShown(order)
      setBusy(false)
    }, 1000)
  }
  return (
    <div className="center">
      <div className="wish-slot" aria-live="polite">{shown >= 0 && <Unroll key={shown} text={wishes[shown]} leaving={busy} />}</div>
      <div className={`rockets ${fired.length === 3 ? 'empty' : ''}`}>
        {[0, 1, 2].map((i) => (
          <button key={i} className={`rocket r${i} ${fired.includes(i) ? 'fire' : ''}`} disabled={fired.includes(i)} onClick={() => fire(i)} aria-label={`Rocket ${i + 1}`}>
            <Rocket kind={i} /><i className="flame" />
          </button>
        ))}
        <div className="bow"><Bow /></div>
      </div>
      <Hint show={fired.length < 3 && !busy}>{hint}</Hint>
      <Cta show={shown === 2} onClick={() => { chime(); next() }}>{button}</Cta>
    </div>
  )
}
