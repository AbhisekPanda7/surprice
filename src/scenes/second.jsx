import { useEffect, useRef, useState } from 'react'
import c from '../config.js'
import fx, { GOLD, LILAC, PINK } from '../fx.js'
import { boom, chime, clink, pop, whoosh } from '../sound.js'
import { Cta, Hint, Typed, useTimeline } from '../ui.jsx'
import { Glass, Heart, Lantern, Popper } from '../art.jsx'

export function Promises({ next }) {
  const { title, accent, hint, cards, button } = c.promises
  const [open, setOpen] = useState(false)
  const [card, setCard] = useState(-1)
  const ref = useRef()
  const last = card === cards.length - 1
  const fire = () => {
    if (open) return
    setOpen(true)
    pop()
    const r = ref.current.getBoundingClientRect()
    fx.confetti(r.left + r.width / 2, r.top + r.height * 0.15, 170)
  }
  useTimeline([[1900, () => setCard(0)]], open)
  useEffect(() => {
    if (card < 0 || last) return
    const id = setTimeout(() => setCard(card + 1), 3200)
    return () => clearTimeout(id)
  }, [card, last])
  return (
    <div className="center promises">
      <h2 className="rise">{title}<em>{accent}</em></h2>
      <button ref={ref} className={`popper ${open ? 'open' : ''}`} onClick={fire} disabled={open} aria-label={hint}><Popper open={open} /></button>
      {open && [0, 1, 2].map((i) => <span key={i} className={`envelope e${i}`}><Heart /></span>)}
      {open && (
        <button className="card" onClick={() => card >= 0 && !last && setCard(card + 1)} aria-live="polite">
          <Heart />
          <span className="promise" key={card}>
            {card >= 0 && cards[card].split(' ').map((w, i) => <span key={i} style={{ animationDelay: `${i * 0.11}s` }}>{w}{' '}</span>)}
          </span>
          <span className="dots">{cards.map((_, i) => <i key={i} className={i === card ? 'on' : ''} />)}</span>
        </button>
      )}
      <Hint show={!open}>{hint}</Hint>
      <Cta show={last} onClick={() => { chime(); next() }}>{button}</Cta>
    </div>
  )
}

export function Toast({ next }) {
  const t = c.toast
  const [step, setStep] = useState(0)
  useTimeline([
    [1350, () => { clink(); setStep(1) }],
    [1700, () => { fx.burst(innerWidth * 0.8, innerHeight * 0.16, 'ring', LILAC); boom() }],
    [2300, () => { fx.burst(innerWidth * 0.18, innerHeight * 0.2, 'sphere', GOLD); setStep(2) }],
    [4600, () => setStep(3)],
  ])
  return (
    <div className="toast">
      <div className="glasses"><div className="glass left"><Glass id="l" /></div><div className="glass right"><Glass id="r" /></div>{step > 0 && <i className="flash" />}</div>
      <div className={`toast-text ${step > 1 ? 'show' : ''}`}>
        <h2>{t.title}<em>{t.accent}</em></h2>
        <p className="soft">{t.text}</p>
      </div>
      <Cta show={step > 2} onClick={() => { chime(); next() }}>{t.button}</Cta>
    </div>
  )
}

const files = import.meta.glob('../photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' })
const photos = Object.keys(files).sort().slice(0, 3).map((k) => files[k])
while (photos.length < 3) photos.push(null)

const Picture = ({ i }) => photos[i]
  ? <img src={photos[i]} alt={`Our photo ${i + 1}`} />
  : <span className="empty-photo"><Heart />Photo {i + 1}</span>

export function Photos({ next }) {
  const t = c.photos
  const [kept, setKept] = useState(0) // photos already on the pile
  const [open, setOpen] = useState(false)
  const [away, setAway] = useState(false)
  const keep = () => {
    setOpen(false)
    setKept(kept + 1)
    whoosh()
    if (kept === 2) {
      setTimeout(() => setAway(true), 1300)
      setTimeout(next, 2900)
    }
  }
  return (
    <div className="photos">
      <div className={`photo-head ${open || away ? 'dim' : ''}`}>
        <p className="eyebrow">{t.eyebrow}</p>
        <h2>{t.title} <em>{t.accent}</em></h2>
      </div>
      {!open && kept < 3 && (
        <button key={kept} className="small-lantern" onClick={() => { chime(); setOpen(true) }} aria-label={t.hintOpen}>
          <Lantern rose={kept === 1} /><Heart className="charm" />
        </button>
      )}
      <div className={`pile ${open ? 'dim' : ''} ${away ? 'away' : ''}`}>
        {[...Array(kept)].map((_, i) => <div key={i} className={`polaroid mini m${i}`}><Picture i={i} /></div>)}
      </div>
      {open && <button className="polaroid full" onClick={keep} aria-label={t.hintClose}><Picture i={kept} /></button>}
      <Hint show={kept < 3} key={open}>{open ? t.hintClose : t.hintOpen}</Hint>
    </div>
  )
}

export function Finale({ next }) {
  const t = c.finale
  const n = t.lines.length
  const [line, setLine] = useState(0)
  const [step, setStep] = useState(0)
  useTimeline([
    [1100, () => setStep(1)], // lines drift away, the turn line rises
    [2000, () => fx.launch(0.5, 0.2, 'ring', GOLD, () => { boom(); setStep(2) })],
    [4300, () => fx.launch(0.5, 0.3, 'heart', PINK, () => { boom(); setStep(3) })],
  ], line > n)
  const finish = () => {
    setStep(5)
    pop()
    fx.confetti(innerWidth / 2, innerHeight * 0.75, 170, 1.25)
    fx.launch(0.15, 0.2, 'sphere', LILAC, boom)
    setTimeout(() => fx.launch(0.85, 0.16, 'sphere', GOLD, boom), 500)
    // the very last line arrives with a heart firework behind it
    setTimeout(() => fx.launch(0.5, 0.66, 'heart', PINK, () => { boom(); setStep(6) }), 1900)
  }
  return (
    <div className={`finale ${step > 0 ? 'turned' : ''}`}>
      <div className="lines">
        {t.lines.map((l, i) => <Typed key={l} text={l} on={line >= i} speed={38} onDone={() => setLine(i + 1)} />)}
      </div>
      <Typed text={t.turn} on={line >= n} speed={36} className="turn" onDone={() => setLine(n + 1)} />
      <div className="ending">
        <h1 className={step > 1 ? 'bloom' : ''}>{t.title}</h1>
        <Typed text={t.accent} on={step > 2} speed={60} className="accent" onDone={() => setStep(4)} />
        <Typed text={t.text} on={step > 3} onDone={() => setTimeout(finish, 300)} />
        <p className={`sign ${step > 4 ? 'show' : ''}`}>— {c.from}</p>
        <p className={`last-line ${step > 5 ? 'show' : ''}`}>{t.lastLine}<Heart /></p>
      </div>
      <button className={`replay ${step > 5 ? 'show' : ''}`} disabled={step < 6} onClick={next}>{t.replay}</button>
    </div>
  )
}
