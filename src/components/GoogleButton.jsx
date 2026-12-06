import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { getAuthError } from '../utils/authErrors.js'

export default function GoogleButton({ onError }) {
  const { loginWithGoogle } = useAuth()
  const [busy, setBusy] = useState(false)

  const handleClick = async () => {
    onError('')
    setBusy(true)
    try {
      await loginWithGoogle()
    } catch (error) {
      onError(getAuthError(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold transition hover:bg-slate-50 disabled:opacity-60"
    >
      <span aria-hidden="true" className="text-base font-bold text-blue-600">
        G
      </span>
      {busy ? 'Connecting...' : 'Continue with Google'}
    </button>
  )
}
