import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

function Avatar({ user }) {
  const [broken, setBroken] = useState(false)

  if (user.photo && !broken) {
    return (
      <img
        src={user.photo}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
        className="size-8 rounded-full"
      />
    )
  }

  return (
    <span className="grid size-8 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
      {(user.name || user.email || '?')[0].toUpperCase()}
    </span>
  )
}

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <img src="/favicon.svg" alt="" className="size-7" />
          Watch Store
        </Link>

        {user ? (
          <div className="flex min-w-0 items-center gap-3">
            <Avatar key={user.uid} user={user} />
            <span className="hidden truncate text-sm sm:block">{user.name || user.email}</span>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-4 text-sm font-medium">
            <Link to="/login" className="hover:text-amber-600">
              Login
            </Link>
            <Link to="/register" className="hover:text-amber-600">
              Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
