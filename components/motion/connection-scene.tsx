// Contact page signature: two parties connected through the five-circle mark. Decorative only.
// The path runs business to provider. The pulse travels from whichever side is active.
const path = 'M86 110 C 140 34, 176 40, 240 110 S 340 186, 394 110'

const circles = [
  { x: 240, y: 97, color: '#E81C35' },
  { x: 267, y: 97, color: '#F8BA19' },
  { x: 213, y: 124, color: '#008071' },
  { x: 240, y: 124, color: '#1172B9' },
  { x: 267, y: 124, color: '#8A47A9' },
]

export function ConnectionScene({ active }: { active: 'business' | 'provider' }) {
  return (
    <svg className="connection-scene" data-active={active} viewBox="0 0 480 220" fill="none" aria-hidden="true" focusable="false">
      <path className="connection-scene__line" d={path} pathLength={100} />
      {/* Remounting on change replays the pulse from the newly active side. */}
      <path key={active} className="connection-scene__pulse" d={path} pathLength={100} />

      <g className="connection-scene__node connection-scene__node--business">
        <circle className="connection-scene__ring" cx="50" cy="110" r="36" />
        <circle className="connection-scene__disc" cx="50" cy="110" r="36" />
        <g className="connection-scene__icon">
          <path d="M35 126V97l15-9v38M50 98h15v28M31 126h38" />
          <path d="M41 103h3M41 110h3M41 117h3M56 106h3M56 113h3M56 120h3" />
        </g>
      </g>

      <g className="connection-scene__node connection-scene__node--provider">
        <circle className="connection-scene__ring" cx="430" cy="110" r="36" />
        <circle className="connection-scene__disc" cx="430" cy="110" r="36" />
        <g className="connection-scene__icon">
          <ellipse cx="430" cy="97" rx="15" ry="5" />
          <path d="M415 97v9c0 2.8 6.7 5 15 5s15-2.2 15-5v-9M415 106v9c0 2.8 6.7 5 15 5s15-2.2 15-5v-9M415 115v8c0 2.8 6.7 5 15 5s15-2.2 15-5v-8" />
        </g>
      </g>

      <circle className="connection-scene__hub" cx="240" cy="110" r="56" />
      {circles.map((circle, index) => (
        <circle key={circle.color} className={`connection-scene__dot connection-scene__dot--${index + 1}`} cx={circle.x} cy={circle.y} r="12.5" fill={circle.color} />
      ))}
    </svg>
  )
}
