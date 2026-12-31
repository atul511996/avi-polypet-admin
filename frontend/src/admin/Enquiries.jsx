import { useEffect, useState } from 'react'
import { adminApi } from '../services/api'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminApi
      .getEnquiries()
      .then((res) => setEnquiries(res.data.data || []))
      .catch((err) => setError(err.message))
  }, [])

  if (error) return <p className="text-red-600">{error}</p>
  if (!enquiries) return <Loading label="Loading enquiries..." />

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy">Enquiries</h1>
      {enquiries.length === 0 ? (
        <div className="mt-5">
          <EmptyState title="No enquiries yet" description="Website contact form submissions will appear here." />
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {enquiries.map((enquiry) => (
            <article key={enquiry.id} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-bold text-navy">{enquiry.name}</h2>
                <p className="text-xs text-slate-400">{new Date(enquiry.createdAt).toLocaleString()}</p>
              </div>
              <p className="mt-1 text-sm text-slate-500">{enquiry.email} · {enquiry.phone}</p>
              {enquiry.product && <p className="mt-1 text-sm font-semibold text-orange">{enquiry.product}</p>}
              <p className="mt-3 text-sm leading-6 text-slate-600">{enquiry.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
