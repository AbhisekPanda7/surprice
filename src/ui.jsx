import { useEffect, useRef, useState } from 'react'
import { calm } from './fx.js'

// Runs [ms, fn] steps after mount (or when `when` turns true); cleans up on unmount.
export function useTimeline(steps, when = true) {
  const ref = useRef(steps)
  ref.current = steps
  useEffect(() => {
    if (!when) return
    const ids = ref.current.map(([ms], i) => setTimeout(() => ref.current[i][1](), ms))
    return () => ids.forEach(clearTimeout)
  }, [when])
}

// Text written letter by letter. Layout is reserved up front so nothing jumps.
// `speed` is ms per letter and may change midway; 0 shows the rest at once.
export function Typed({ text, on = true, speed = 32, glow = true, className = '', as: Tag = 'p', onDone }) {
  const [n, setN] = useState(0)
  const pos = useRef(0)
  const done = useRef(onDone)
  done.current = onDone
  const total = text.length
  useEffect(() => {
    if (!on || pos.current >= total) return
    if (speed === 0) { pos.current = total; setN(total); done.current?.(); return }
    if (calm) { setN(total); const id = setTimeout(() => done.current?.(), 300); return () => clearTimeout(id) }
    const id = setInterval(() => {
      setN(++pos.current)
      if (pos.current >= total) { clearInterval(id); done.current?.() }
    }, speed)
    return () => clearInterval(id)
  }, [on, total, speed])

  let k = 0
  return (
    <Tag className={`typed ${className}`}>
      <span className="sr">{on ? text : ''}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => {
          const chars = [...word].map((c) => {
            const i = k++
            return <span key={i} className={`ch ${i < n ? 'in' : ''} ${glow && on && i === n - 1 && n < total ? 'tip' : ''}`}>{c}</span>
          })
          k++ // the space
          return <span key={w}><span className="word">{chars}</span>{' '}</span>
        })}
      </span>
    </Tag>
  )
}

// Letters start bunched on a curve, then unroll into a straight line.
export function Unroll({ text, leaving }) {
  const mid = (text.length - 1) / 2
  let k = 0
  return (
    <p className={`unroll ${leaving ? 'leaving' : ''}`} aria-label={text}>
      {text.split(' ').map((word, w) => {
        const chars = [...word].map((c) => {
          const o = (k++ - mid) / mid
          return <span key={k} aria-hidden="true" style={{ '--x': `${-o * 60}px`, '--y': `${-o * o * 30}px`, '--r': `${-o * 28}deg` }}>{c}</span>
        })
        k++
        return <span className="word" key={w}>{chars}</span>
      })}
    </p>
  )
}

export function Cta({ children, show = true, onClick }) {
  return (
    <button className={`cta ${show ? 'show' : ''}`} disabled={!show} onClick={onClick}>
      {children}
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#fff" opacity=".35" /><path d="M6 10h8m-3-3 3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  )
}

export const Hint = ({ children, show = true }) => <p className={`hint ${show ? 'show' : ''}`}>{children}</p>
