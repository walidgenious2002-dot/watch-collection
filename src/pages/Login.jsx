import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AuthCard from '../components/AuthCard.jsx'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useForm } from '../hooks/useForm.js'
import { getAuthError } from '../utils/authErrors.js'
import { validateLogin } from '../utils/validation.js'

export default function Login() {
  const { login } = useAuth()
  const location = useLocation()
  const [error, setError] = useState('')
  const { field, handleSubmit, submitting } = useForm(
    { email: '', password: '' },
    validateLogin,
  )

  const submit = handleSubmit(async ({ email, password }) => {
    setError('')
    try {
      await login(email.trim(), password)
    } catch (err) {
      setError(getAuthError(err))
    }
  })

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Use your institutional email to browse the collection."
      error={error}
      onError={setError}
      footer={
        <>
          New here?{' '}
          <Link to="/register" state={location.state} className="font-semibold text-amber-600">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          {...field('password')}
        />
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </AuthCard>
  )
}
