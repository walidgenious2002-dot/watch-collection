import { Link } from 'react-router-dom'
import { formatPrice } from '../data/watches.js'
import HeartButton from './HeartButton.jsx'
import WatchImage from './WatchImage.jsx'

export default function WatchCard({ watch, favorite, onToggleFavorite }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/watches/${watch.id}`} className="block">
        <div className="bg-gradient-to-b from-stone-100 to-stone-200 p-4">
          <WatchImage watch={watch} className="mx-auto h-48 transition group-hover:scale-105" />
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold tracking-wide text-amber-600 uppercase">{watch.brand}</p>
          <h3 className="font-semibold">{watch.name}</h3>
          <p className="mt-1 text-xs text-slate-500">
            {watch.colorName} · {watch.waterResistance}m water resistant
          </p>
          <p className="mt-2 text-lg font-bold">{formatPrice(watch.price)}</p>
        </div>
      </Link>
      <HeartButton
        active={favorite}
        label={watch.name}
        onClick={() => onToggleFavorite(watch.id)}
        className="absolute top-3 right-3"
      />
    </div>
  )
}
