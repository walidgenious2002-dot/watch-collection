import { useState } from 'react'
import WatchCard from '../components/WatchCard.jsx'
import { brands, watches } from '../data/watches.js'
import Alert from '../components/Alert.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useFavorites } from '../hooks/useFavorites.js'

const SORTS = {
  default: 'Featured',
  low: 'Price: low to high',
  high: 'Price: high to low',
}

export default function Watches() {
  const { user } = useAuth()
  // Controlled inputs: protita value React state e thake
  const [search, setSearch] = useState('')
  const [brand, setBrand] = useState('All')
  const [sort, setSort] = useState('default')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const { favoriteIds, error, toggleFavorite } = useFavorites(user.uid)

  const query = search.trim().toLowerCase()

  const visible = watches
    .filter((w) => brand === 'All' || w.brand === brand)
    .filter((w) => !onlyFavorites || favoriteIds.includes(w.id))
    .filter((w) => !query || `${w.name} ${w.brand} ${w.colorName} ${w.category}`.toLowerCase().includes(query))
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Hello, {user.name || user.email} 👋</h1>
        <p className="text-sm text-slate-500">Choose a watch to see its full details.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_180px_200px]">
        <input
          type="search"
          className="input"
          placeholder="Search by name, brand, colour..."
          aria-label="Search watches"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input" aria-label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="All">All brands</option>
          {brands.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
        <select className="input" aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          {Object.entries(SORTS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <Alert message={error} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <p>{visible.length} watches</p>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => setOnlyFavorites(e.target.checked)}
            className="size-4 accent-amber-600"
          />
          Favourites only ({favoriteIds.length})
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          {onlyFavorites ? 'You have no favourite watches yet.' : 'No watch matches your search.'}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((w) => (
            <WatchCard
              key={w.id}
              watch={w}
              favorite={favoriteIds.includes(w.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
