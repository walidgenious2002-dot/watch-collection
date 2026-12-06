// Watch er ছবি code diye আঁকা (SVG), tai kono image file lage na.
// Chaile ashol ছবি use korte pari: <img src={watch.image} />

const MARKERS = Array.from({ length: 12 }, (_, i) => i)

function Strap({ type, color }) {
  return (
    <g>
      <rect x="68" y="0" width="64" height="100" rx="8" fill={color} />
      <rect x="68" y="200" width="64" height="100" rx="8" fill={color} />
      {type === 'leather' && (
        <g stroke="#fff" strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="1.5">
          <line x1="74" y1="6" x2="74" y2="96" />
          <line x1="126" y1="6" x2="126" y2="96" />
          <line x1="74" y1="204" x2="74" y2="294" />
          <line x1="126" y1="204" x2="126" y2="294" />
        </g>
      )}
      {type === 'steel' && (
        <g stroke="#000" strokeOpacity="0.25" strokeWidth="1.5">
          {[15, 35, 55, 75, 215, 235, 255, 275].map((y) => (
            <line key={y} x1="68" y1={y} x2="132" y2={y} />
          ))}
        </g>
      )}
      {type === 'rubber' && (
        <g stroke="#000" strokeOpacity="0.2" strokeWidth="3" strokeLinecap="round">
          {[20, 45, 70, 230, 255, 280].map((y) => (
            <line key={y} x1="82" y1={y} x2="118" y2={y} />
          ))}
        </g>
      )}
    </g>
  )
}

export default function WatchImage({ watch, className = '' }) {
  const { dial, case: caseColor, strap } = watch.colors
  // Dial dark hole marker o hand er rong light/dark nirbachon
  const dark = parseInt(dial.slice(1), 16) < 0x808080
  const ink = dark ? '#f8fafc' : '#0f172a'

  return (
    <svg
      viewBox="0 0 200 300"
      role="img"
      aria-label={`${watch.name} watch in ${watch.colorName}`}
      className={className}
    >
      <Strap type={watch.strapType} color={strap} />
      {/* crown */}
      <rect x="164" y="143" width="12" height="14" rx="3" fill={caseColor} />
      {/* case */}
      <circle cx="100" cy="150" r="66" fill={caseColor} />
      <circle cx="100" cy="150" r="66" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="2" />
      {/* dial */}
      <circle cx="100" cy="150" r="56" fill={dial} />
      <circle cx="100" cy="150" r="56" fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
      {MARKERS.map((i) => (
        <line
          key={i}
          x1="100"
          y1={i % 3 === 0 ? 100 : 102}
          x2="100"
          y2={i % 3 === 0 ? 112 : 108}
          stroke={ink}
          strokeWidth={i % 3 === 0 ? 3 : 1.5}
          strokeLinecap="round"
          transform={`rotate(${i * 30} 100 150)`}
        />
      ))}
      {/* hands: 10:10 */}
      <line x1="100" y1="150" x2="78" y2="132" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <line x1="100" y1="150" x2="122" y2="116" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="160" x2="100" y2="104" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="100" cy="150" r="4" fill="#ef4444" />
    </svg>
  )
}
