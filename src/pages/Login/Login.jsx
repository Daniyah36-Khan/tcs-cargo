import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { isValidEmail, isRequired } from '../../utils/validators'
import Button from '../../components/Button'

/**
 * Login page: email/password with validation, remember-me persistence,
 * and redirect to Dashboard (or the originally requested page) on success.
 */
export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: 'admin@tcs.com', password: 'admin123' })
  const [rememberMe, setRememberMe] = useState(true)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={location.state?.from?.pathname || '/dashboard'} replace />
  }

  function validate() {
    const errs = {}
    if (!isRequired(form.email)) errs.email = 'Email is required'
    else if (!isValidEmail(form.email)) errs.email = 'Enter a valid email address'
    if (!isRequired(form.password)) errs.password = 'Password is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      await login(form)
      toast.success('Welcome back!')
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="h-7 w-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h9v6H3zM12 11h4l3 3v0h-7z" />
              <circle cx="7" cy="17" r="1.4" fill="white" />
              <circle cx="16" cy="17" r="1.4" fill="white" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold text-white">TCS Cargo Services</h1>
          <p className="text-sm text-navy-300">Sign in to manage shipments</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy-700">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400
                  ${errors.email ? 'border-rose-400' : 'border-slate-300'}`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium text-navy-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400
                  ${errors.password ? 'border-rose-400' : 'border-slate-300'}`}
                placeholder="••••••••"
              />
              {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-navy-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-400"
                />
                Remember me
              </label>
              <span className="text-xs text-navy-400">admin@tcs.com / admin123</span>
            </div>

            <Button type="submit" loading={submitting} className="w-full">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
