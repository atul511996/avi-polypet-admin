import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../services/api'
import Loading from '../components/Loading'

const cards = [
  { key: 'totalProducts', label: 'Total Products' },
  { key: 'activeProducts', label: 'Active Products' },
  { key: 'disabledProducts', label: 'Disabled Products' },
  { key: 'featuredProducts', label: 'Featured Products' },
  { key: 'totalCategories', label: 'Total Categories' },
]

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminApi
      .dashboard()
      .then((res) => setStats(res.data.data))
      .catch((err) => setError(err.message))
  }, [])

  if (error) return <p className="text-red-600">{error}</p>
  if (!stats) return <Loading label="Loading dashboard..." />

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-navy">Dashboard</h1>
        <Link to="/admin/products/new" className="rounded-xl bg-orange px-4 py-2 text-sm font-bold text-white">
          Add Product
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <div key={card.key} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{card.label}</p>
            <p className="mt-3 text-3xl font-extrabold text-navy">{stats[card.key]}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">New enquiries received</p>
        <p className="mt-2 text-2xl font-extrabold text-navy">{stats.totalEnquiries}</p>
      </div>
    </div>
  )
}
