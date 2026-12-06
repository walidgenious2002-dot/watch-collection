import { useEffect, useState } from 'react'
import GoogleButton from './GoogleButton.jsx'
import Alert from './Alert.jsx'
import Walker from './Walker.jsx'

// Animation shudhu prothombar dekhabe (login <-> register e giye abar korbe na)
let played = false

// Login ar Register page er common layout
export default function AuthCard({ title, subtitle, error, onError, children, footer }) {
  const [animate] = useState(() => !played)
  useEffect(() => {
    played = true
  }, [])

  return (
    <div className={`auth-stage relative ${animate ? 'auth-animate' : ''}`}>
      {animate && (
        <p className="auth-bubble-1 pointer-events-none absolute inset-x-0 top-1/3 mx-auto w-fit max-w-[80%] rounded-2xl bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white shadow-lg">
          Wait a second! Let me grab the login form for you! 👋
        </p>
      )}

      <div className="auth-pusher relative mx-auto max-w-md">
        {animate && (
          <div className="auth-walker relative mb-1 h-24 md:absolute md:-left-20 md:bottom-0 md:mb-0 md:h-36">
            <span className="auth-bubble-2 absolute -top-9 left-6 w-max rounded-2xl bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg md:-top-10 md:left-auto md:right-2">
              Here is your form! ✨
            </span>
            <Walker className="h-full" />
          </div>
        )}

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-1 mb-6 text-sm text-slate-500">{subtitle}</p>

          <div className="space-y-4">
            <Alert message={error} />
            <GoogleButton onError={onError} />

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="h-px flex-1 bg-slate-200" />
              OR
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            {children}
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
        </section>
      </div>
    </div>
  )
}
