// All illustrations are inline SVG, so they stay sharp and load instantly.
export const HEART = 'M0 9C-14 -1 -11 -12 -5 -12 -2 -12 0 -10 0 -7 0 -10 2 -12 5 -12 11 -12 14 -1 0 9Z'
const star = (x, y, r) => `M${x} ${y - r}l${r * 0.22} ${r * 0.78} ${r * 0.78} ${r * 0.22}-${r * 0.78} ${r * 0.22}-${r * 0.22} ${r * 0.78}-${r * 0.22}-${r * 0.78}-${r * 0.78}-${r * 0.22} ${r * 0.78}-${r * 0.22}z`

export function Lantern({ rose = false }) {
  const id = rose ? 'lan-r' : 'lan-g'
  const heart = rose ? '#e8506a' : '#ee6f2d'
  return (
    <svg viewBox="0 0 200 245" className="lantern-art" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={rose ? '#f58b86' : '#f39a3f'} />
          <stop offset=".45" stopColor={rose ? '#ffc27d' : '#ffcb57'} />
          <stop offset="1" stopColor="#fffbd9" />
        </linearGradient>
        <linearGradient id={`${id}s`}>
          <stop offset="0" stopColor="#c4571a" stopOpacity=".4" /><stop offset=".25" stopColor="#c4571a" stopOpacity="0" />
          <stop offset=".78" stopColor="#c4571a" stopOpacity="0" /><stop offset="1" stopColor="#c4571a" stopOpacity=".35" />
        </linearGradient>
        <radialGradient id={`${id}f`}><stop offset="0" stopColor="#fffef0" /><stop offset=".5" stopColor="#ffe27a" /><stop offset="1" stopColor="#f3a03c" /></radialGradient>
      </defs>
      {['url(#' + id + ')', 'url(#' + id + 's)'].map((f) => <path key={f} fill={f} d="M32 38Q36 8 100 6T168 38L184 210Q100 246 16 210Z" />)}
      <g stroke="#d9782a" strokeOpacity=".2" fill="none"><path d="M62 12Q52 110 54 226M100 6V234M138 12Q148 110 146 226" /></g>
      <ellipse cx="100" cy="212" rx="84" ry="22" fill={`url(#${id}f)`} stroke="#fff3b8" strokeWidth="2" />
      <path d={HEART} fill={heart} transform="translate(76 98) rotate(-8) scale(2.7)" />
      <path d="M57 78q4-6 11-6" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d={star(138, 78, 9) + star(126, 134, 12) + star(152, 112, 6)} fill={heart} opacity=".8" />
    </svg>
  )
}

export function Rocket({ kind }) {
  const red = kind === 1
  const body = red ? ['#7c1f42', '#d8486a', '#7c1f42'] : ['#38206e', '#7a4cc4', '#38206e']
  return (
    <svg viewBox="0 0 60 260" aria-hidden="true">
      <defs>
        <linearGradient id={`rb${kind}`}>{body.map((c, i) => <stop key={i} offset={[0, 0.4, 1][i]} stopColor={c} />)}</linearGradient>
        <linearGradient id={`rg${kind}`}><stop offset="0" stopColor="#a96a24" /><stop offset=".4" stopColor="#ffe3a0" /><stop offset="1" stopColor="#b87528" /></linearGradient>
        <clipPath id={`rc${kind}`}><path d="M10 52h40v84H10z" /></clipPath>
      </defs>
      <path d="M27.5 140h5v112h-5z" fill="#f6d9a0" />
      {[...Array(10)].map((_, i) => <path key={i} d={`M27.5 ${150 + i * 10}l5-5v4l-5 5z`} fill="#a2473f" />)}
      <path d="M30 4Q43 24 49 46H11Q17 24 30 4Z" fill={`url(#rb${kind})`} />
      <path d="M10 52h40v84H10z" fill={`url(#rb${kind})`} />
      <g clipPath={`url(#rc${kind})`} fill={`url(#rg${kind})`}>
        {kind === 0 && <path d={star(20, 68, 5) + star(38, 80, 6) + star(22, 98, 6) + star(40, 112, 5) + star(24, 126, 4)} />}
        {red && <path d={star(28, 82, 16) + star(40, 116, 9) + star(18, 118, 5)} />}
        {kind === 2 && [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M5 ${68 + i * 19}l50-24v8l-50 24z`} />)}
      </g>
      <rect x="7" y="44" width="46" height="11" rx="3" fill={`url(#rg${kind})`} />
      <rect x="7" y="131" width="46" height="11" rx="3" fill={`url(#rg${kind})`} />
    </svg>
  )
}

export const Bow = () => (
  <svg viewBox="0 0 100 64" aria-hidden="true">
    <defs><linearGradient id="bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeab5" /><stop offset="1" stopColor="#c98a35" /></linearGradient></defs>
    <path fill="url(#bow)" d="M48 30 30 60l8-1 4 5 10-28 10 28 4-5 8 1-18-30zM50 28C34 2 4 0 4 16s26 24 46 12ZM50 28C66 2 96 0 96 16S70 40 50 28Z" />
    <ellipse cx="50" cy="28" rx="9" ry="8" fill="#e9b355" />
  </svg>
)

export const Popper = ({ open }) => (
  <svg viewBox="0 0 80 220" aria-hidden="true">
    <defs>
      <linearGradient id="pg"><stop offset="0" stopColor="#9a6123" /><stop offset=".4" stopColor="#ffe09a" /><stop offset="1" stopColor="#a96c26" /></linearGradient>
      <clipPath id="pc"><path d="M16 36h48v138H16z" /></clipPath>
    </defs>
    <path className="string" d="M40 178q-7 10 0 18t0 14" stroke="#ffe9c2" strokeWidth="2.5" fill="none" />
    <circle cx="40" cy="213" r="4" fill="none" stroke="#ffe9c2" strokeWidth="2.5" />
    <path d="M16 36h48v138H16z" fill="url(#pg)" />
    <g clipPath="url(#pc)" fill="#5a2f8f" opacity=".92">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M10 ${68 + i * 29}l60-32v13l-60 32z`} />)}</g>
    <rect x="12" y="168" width="56" height="11" rx="4" fill="#8a5520" />
    {open
      ? <ellipse cx="40" cy="36" rx="24" ry="6" fill="#241238" stroke="#ffe09a" strokeWidth="2.5" />
      : <path d="M12 38l5-15 8 3 5-13 9 7 7-9 6 13 9-1 7 15Q40 46 12 38Z" fill="#fff3d9" />}
  </svg>
)

export const Glass = ({ id }) => (
  <svg viewBox="0 0 100 330" aria-hidden="true">
    <defs>
      <linearGradient id={`wine${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffedaa" /><stop offset=".55" stopColor="#f6bf50" /><stop offset="1" stopColor="#c67f24" /></linearGradient>
    </defs>
    <path d="M17 62h66c0 50-10 92-33 118C27 154 17 112 17 62Z" fill={`url(#wine${id})`} />
    <ellipse cx="50" cy="62" rx="33" ry="5" fill="#fff3c4" />
    {[[36, 150, 0], [52, 160, 0.7], [62, 140, 1.3], [44, 130, 1.8], [56, 120, 0.4], [32, 115, 1.1]].map(([x, y, d]) => (
      <circle key={x} className="bubble" cx={x} cy={y} r="2" fill="#fffbe6" style={{ animationDelay: `${d}s` }} />
    ))}
    <path d="M15 8C13 90 22 154 50 184 78 154 87 90 85 8" fill="#fff" fillOpacity=".07" stroke="#fff" strokeOpacity=".75" strokeWidth="2" />
    <ellipse cx="50" cy="8" rx="35" ry="5" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" />
    <path d="M25 24q0 66 13 106" stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M50 184v128" stroke="#fff" strokeOpacity=".75" strokeWidth="4" />
    <ellipse cx="50" cy="316" rx="33" ry="7" fill="#fff" fillOpacity=".14" stroke="#fff" strokeOpacity=".75" strokeWidth="2" />
  </svg>
)

export const Heart = (p) => <svg viewBox="-13 -13 26 24" aria-hidden="true" {...p}><path d={HEART} fill="currentColor" /></svg>
