export default function SetupNotice() {
  return (
    <main className="mx-auto max-w-lg px-4 py-16">
      <h1 className="text-2xl font-bold">Firebase setup needed</h1>
      <p className="mt-2 text-slate-600">
        Your Firebase config is missing. Complete these steps, then restart the dev server.
      </p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
        <li>Create a project in Firebase Console and add a Web app.</li>
        <li>Enable Google and Email/Password in Authentication.</li>
        <li>
          Copy <code>.env.example</code> to <code>.env</code> and fill in the values.
        </li>
        <li>
          Run <code>npm run dev</code> again.
        </li>
      </ol>
    </main>
  )
}
