import { useState } from 'react'
import Alert from '../components/Alert.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { getAuthError } from '../utils/authErrors.js'

export default function VerifyEmail() {
  const { user, resendVerification, refreshUser, logout } = useAuth()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (action, onDone) => {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      onDone(await action())
    } catch (err) {
      setError(getAuthError(err))
    } finally {
      setBusy(false)
    }
  }

  const resend = () => run(resendVerification, () => setMessage('Verification email sent again. Check your inbox and spam folder.'))

  // Verified hole user state update hoy, ar route guard nije dashboard e pathay
  const check = () =>
    run(refreshUser, (verified) => {
      if (!verified) setError('Your email is not verified yet. Click the link in the email first.')
    })

  return (
    <section className="mx-auto max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold">Verify your email</h1>
      <p className="text-sm text-slate-600">
        We sent a verification link to <strong className="break-all">{user.email}</strong>. Open it, then come back
        and press the button below.
      </p>

      <Alert message={error} />
      {message && (
        <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          {message}
        </p>
      )}

      <button type="button" onClick={check} disabled={busy} className="btn-primary">
        I have verified my email
      </button>
      <button
        type="button"
        onClick={resend}
        disabled={busy}
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 disabled:opacity-60"
      >
        Resend email
      </button>
      <button type="button" onClick={logout} className="w-full text-sm text-slate-500 hover:underline">
        Use a different account
      </button>
    </section>
  )
}
