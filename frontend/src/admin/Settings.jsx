import { useEffect, useState } from 'react'
import { publicApi, adminApi } from '../services/api'
import { useToast } from '../context/ToastContext'
import Loading from '../components/Loading'

export default function Settings() {
  const toast = useToast()
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    publicApi.getSettings().then((res) => setForm(res.data.data)).catch((error) => toast.push(error.message, 'error'))
  }, [toast])

  if (!form) return <Loading label="Loading settings..." />

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setSaving(true)
    try {
      const payload = {
        ...form,
        directors: String(form.directorsText || (form.directors || []).join(', '))
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      }
      const res = await adminApi.updateSettings(payload)
      setForm(res.data.data)
      toast.push('Settings saved')
    } catch (error) {
      toast.push(error.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  const fields = [
    ['companyName', 'Company Name'],
    ['phone', 'Phone'],
    ['whatsapp', 'WhatsApp'],
    ['email', 'Email'],
    ['alternateEmail', 'Alternate Email'],
    ['address', 'Address'],
    ['businessHours', 'Business Hours'],
    ['cin', 'CIN'],
    ['seoTitle', 'SEO Title'],
    ['seoDescription', 'SEO Description'],
  ]

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy">Website Settings</h1>
      <form onSubmit={onSubmit} className="mt-5 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        {fields.map(([name, label]) => (
          <label key={name} className="block text-sm font-semibold text-navy">
            {label}
            <input name={name} value={form[name] || ''} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal" />
          </label>
        ))}
        <label className="block text-sm font-semibold text-navy">
          Directors (comma separated)
          <input
            name="directorsText"
            value={form.directorsText ?? (form.directors || []).join(', ')}
            onChange={update}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal"
          />
        </label>
        <button disabled={saving} className="rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  )
}
