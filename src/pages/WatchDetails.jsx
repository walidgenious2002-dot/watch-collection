import { Link, useParams } from 'react-router-dom'
import WatchImage from '../components/WatchImage.jsx'
import HeartButton from '../components/HeartButton.jsx'
import { formatPrice, getWatch } from '../data/watches.js'
import { useAuth } from '../hooks/useAuth.js'
import { useFavorites } from '../hooks/useFavorites.js'
import NotFound from './NotFound.jsx'

export default function WatchDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const { favoriteIds, toggleFavorite } = useFavorites(user.uid)
  const watch = getWatch(id)

  if (!watch) return <NotFound />

  const specs = [
    ['Brand', watch.brand],
    ['Colour', watch.colorName],
    ['Strap material', watch.strapMaterial],
    ['Case material', watch.caseMaterial],
    ['Case size', `${watch.caseSize} mm`],
    ['Water resistance', `${watch.waterResistance} m`],
    ['Movement', watch.movement],
    ['Category', watch.category],
    ['Warranty', watch.warranty],
  ]

  return (
    <div className="space-y-4">
      <Link to="/watches" className="text-sm font-medium text-amber-600 hover:underline">
        ← Back to collection
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative self-start rounded-2xl bg-gradient-to-b from-stone-100 to-stone-200 p-8">
          <HeartButton
            active={favoriteIds.includes(watch.id)}
            label={watch.name}
            onClick={() => toggleFavorite(watch.id)}
            className="absolute top-4 right-4"
          />
          <WatchImage watch={watch} className="mx-auto h-80" />
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-amber-600 uppercase">{watch.brand}</p>
          <h1 className="text-3xl font-bold">{watch.name}</h1>
          <p className="mt-2 text-3xl font-bold">{formatPrice(watch.price)}</p>
          <p className="mt-4 text-slate-600">{watch.description}</p>

          <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {specs.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-slate-500">Colours:</span>
            {Object.entries(watch.colors).map(([part, hex]) => (
              <span
                key={part}
                title={part}
                className="size-6 rounded-full border border-slate-300"
                style={{ backgroundColor: hex }}
              />
            ))}
            <span className="text-xs text-slate-400">dial · case · strap</span>
          </div>
        </div>
      </div>
    </div>
  )
}
