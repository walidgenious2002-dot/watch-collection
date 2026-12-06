export default function HeartButton({ active, onClick, label, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${label} from favourites` : `Add ${label} to favourites`}
      className={`grid size-9 place-items-center rounded-full bg-white/90 text-xl shadow transition hover:scale-110 ${
        active ? 'text-red-500' : 'text-slate-400'
      } ${className}`}
    >
      {active ? '♥' : '♡'}
    </button>
  )
}
