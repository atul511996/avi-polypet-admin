import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Seo from '../components/Seo'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const { admin, login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (admin) return <Navigate to="/admin" replace />

  async function onSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await login(form)
      toast.push('Welcome back')
      navigate('/admin')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-navy px-4">
      <Seo title="Admin Login | AVI Polypet" description="Admin login for AVI Polypet catalog management." path="/admin/login" noIndex />
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <img src="/images/logo.png" alt="AVI Polypet Private Limited logo" className="mb-4 h-16 w-16 rounded-full object-cover" />
        <p className="text-sm font-bold uppercase tracking-wide text-orange">Admin Panel</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy">Sign in</h1>
        <p className="mt-2 text-sm text-slate-500">Use your administrator username and password.</p>
        {error && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
        <label className="mt-6 block text-sm font-semibold text-navy">
          Username
          <input
            required
            value={form.username}
            onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange"
          />
        </label>
        <label className="mt-4 block text-sm font-semibold text-navy">
          Password
          <input
            required
            type="password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange"
          />
        </label>
        <button disabled={submitting} className="mt-6 w-full rounded-xl bg-orange py-3 text-sm font-bold text-white disabled:opacity-60">
          {submitting ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}
