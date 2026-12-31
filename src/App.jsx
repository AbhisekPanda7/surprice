import { useCallback, useEffect, useRef, useState } from 'react'
import config from './config.js'
import fx from './fx.js'
import { setMuted, unlock } from './sound.js'
import { Greeting, LanternScene, Letter, Rockets } from './scenes/first.jsx'
import { Promises, Toast, Photos, Finale } from './scenes/second.jsx'

const SCENES = [Greeting, LanternScene, Letter, Rockets, Promises, Toast, Photos, Finale]
// ?scene=4 opens a scene directly, handy while editing
const first = Math.min(SCENES.length - 1, Math.max(0, Number(new URLSearchParams(location.search).get('scene')) || 0))

export default function App() {
  const back = useRef(), front = useRef(), moving = useRef(false)
  const [scene, setScene] = useState(first)
  const [leaving, setLeaving] = useState(false)
  const [mute, setMute] = useState(false)

  useEffect(() => fx.start(back.current, front.current), [])

  const go = useCallback((to) => {
    if (moving.current) return
    moving.current = true
    setLeaving(true)
    setTimeout(() => { setScene(to); setLeaving(false); moving.current = false }, 550)
  }, [])

  const Scene = SCENES[scene]
  const last = scene === SCENES.length - 1
  return (
    <div className="app" onPointerDown={unlock} onKeyDown={unlock}>
      <div className={`dawn ${last ? 'on' : ''}`} />
      <canvas ref={back} />
      <main key={scene} className={`scene ${leaving ? 'out' : ''}`}>
        <Scene next={() => go(last ? 0 : scene + 1)} />
      </main>
      <canvas ref={front} className="front" />
      {config.sound && <button className="mute" aria-label={mute ? 'Turn sound on' : 'Turn sound off'} onClick={() => { setMute(!mute); setMuted(!mute) }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" />{mute ? <path d="m17 9 5 6m0-6-5 6" /> : <path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12" />}</svg>
      </button>}
    </div>
  )
}
