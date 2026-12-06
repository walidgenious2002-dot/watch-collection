// Chhoto cartoon character (SVG). Pa duto CSS diye hanta-r moto dole.
export default function Walker({ className = '' }) {
  return (
    <svg viewBox="0 0 80 140" className={className} aria-hidden="true">
      {/* pa */}
      <g className="walker-leg walker-leg-a">
        <rect x="30" y="84" width="11" height="42" rx="5" fill="#1e293b" />
        <rect x="27" y="123" width="19" height="9" rx="4.5" fill="#f1f5f9" />
      </g>
      <g className="walker-leg walker-leg-b">
        <rect x="42" y="84" width="11" height="42" rx="5" fill="#334155" />
        <rect x="39" y="123" width="19" height="9" rx="4.5" fill="#f1f5f9" />
      </g>
      {/* body (hoodie) */}
      <rect x="22" y="48" width="38" height="44" rx="12" fill="#f59e0b" />
      <rect x="34" y="70" width="14" height="10" rx="3" fill="#d97706" />
      {/* haat (card er dike thela) */}
      <g className="walker-arm">
        <rect x="52" y="54" width="26" height="10" rx="5" fill="#f59e0b" />
        <circle cx="78" cy="59" r="6" fill="#fcd9b6" />
      </g>
      {/* matha */}
      <circle cx="42" cy="30" r="18" fill="#fcd9b6" />
      <path d="M24 28a18 18 0 0 1 36 0z" fill="#dc2626" />
      <rect x="40" y="22" width="26" height="7" rx="3.5" fill="#dc2626" />
      <circle cx="49" cy="33" r="2.4" fill="#0f172a" />
      <path d="M44 41q5 4 10 0" stroke="#0f172a" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}
