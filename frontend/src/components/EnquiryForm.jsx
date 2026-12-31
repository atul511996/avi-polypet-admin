import { useState } from 'react'
import { publicApi } from '../services/api'
import { useToast } from '../context/ToastContext'

const initial = { name: '', phone: '', email: '', company: '', product: '', message: '' }

export default function EnquiryForm({ defaultProduct = '' }) {
  const [form, setForm] = useState({ ...initial, product: defaultProduct })
  const [submitting, setSubmitting] = useState(false)
  const toast = useToast()

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    try {
      await publicApi.sendEnquiry(form)
      toast.push('Enquiry submitted. Our team will contact you shortly.')
      setForm({ ...initial, product: defaultProduct })
    } catch (error) {
      toast.push(error.message, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-semibold text-navy">
          Name
          <input required name="name" value={form.name} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange" />
        </label>
        <label className="text-sm font-semibold text-navy">
          Phone
          <input required name="phone" value={form.phone} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange" />
        </label>
        <label className="text-sm font-semibold text-navy">
          Email
          <input required type="email" name="email" value={form.email} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange" />
        </label>
        <label className="text-sm font-semibold text-navy">
          Company
          <input name="company" value={form.company} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange" />
        </label>
      </div>
      <label className="block text-sm font-semibold text-navy">
        Product
        <input name="product" value={form.product} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange" />
      </label>
      <label className="block text-sm font-semibold text-navy">
        Message
        <textarea required name="message" rows="4" value={form.message} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-orange" />
      </label>
      <button disabled={submitting} className="rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
        {submitting ? 'Sending...' : 'Send Enquiry'}
      </button>
    </form>
  )
}
