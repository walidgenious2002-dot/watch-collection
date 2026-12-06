import { ALLOWED_LABEL } from '../utils/email.js'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AuthCard from '../components/AuthCard.jsx'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useForm } from '../hooks/useForm.js'
import { getAuthError } from '../utils/authErrors.js'
import { validateRegister } from '../utils/validation.js'

const EMPTY = { name: '', email: '', password: '', confirmPassword: '' }

export default function Register() {
  const { register } = useAuth()
  const location = useLocation()
  const [error, setError] = useState('')
  const { field, handleSubmit, submitting } = useForm(EMPTY, validateRegister)

  const submit = handleSubmit(async ({ name, email, password }) => {
    setError('')
    try {
      await register(name.trim(), email.trim(), password)
    } catch (err) {
      setError(getAuthError(err))
    }
  })

  return (
    <AuthCard
      title="Create your account"
      subtitle={`Only ${ALLOWED_LABEL} email addresses can register.`}
      error={error}
      onError={setError}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" state={location.state} className="font-semibold text-amber-600">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <FormField label="Full name" autoComplete="name" {...field('name')} />
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          {...field('password')}
        />
        <FormField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          {...field('confirmPassword')}
        />
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? 'Creating account...' : 'Register'}
        </button>
      </form>
    </AuthCard>
  )
}
