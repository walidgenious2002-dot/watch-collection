import GoogleButton from './GoogleButton.jsx'
import Alert from './Alert.jsx'

// Login ar Register page er common layout
export default function AuthCard({ title, subtitle, error, onError, children, footer }) {
  return (
    <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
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
  )
}
