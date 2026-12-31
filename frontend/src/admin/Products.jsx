import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi, publicApi } from '../services/api'
import { formatPrice, imageUrl } from '../utils/format'
import { useToast } from '../context/ToastContext'
import ConfirmDialog from '../components/ConfirmDialog'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'

export default function AdminProducts() {
  const toast = useToast()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 })
  const [filters, setFilters] = useState({ search: '', category: '', status: '', sort: '', page: 1 })
  const [loading, setLoading] = useState(true)
  const [pendingDelete, setPendingDelete] = useState(null)

  async function load(nextFilters = filters) {
    setLoading(true)
    try {
      const res = await adminApi.getProducts({ ...nextFilters, limit: 8 })
      setProducts(res.data.data || [])
      setPagination(res.data.pagination)
    } catch (error) {
      toast.push(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    publicApi.getCategories().then((res) => setCategories(res.data.data || [])).catch(() => {})
  }, [])

  useEffect(() => {
    load(filters)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  async function toggleStatus(product) {
    const status = product.status === 'ACTIVE' ? 'DISABLED' : 'ACTIVE'
    try {
      await adminApi.updateStatus(product.id, { status })
      toast.push(`Product ${status === 'ACTIVE' ? 'enabled' : 'disabled'}`)
      load()
    } catch (error) {
      toast.push(error.message, 'error')
    }
  }

  async function toggleFeatured(product) {
    try {
      await adminApi.updateStatus(product.id, { featured: !product.featured })
      toast.push(product.featured ? 'Removed from featured' : 'Marked as featured')
      load()
    } catch (error) {
      toast.push(error.message, 'error')
    }
  }

  async function confirmDelete() {
    try {
      await adminApi.deleteProduct(pendingDelete.id)
      toast.push('Product deleted')
      setPendingDelete(null)
      load()
    } catch (error) {
      toast.push(error.message, 'error')
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-navy">Products</h1>
        <Link to="/admin/products/new" className="rounded-xl bg-orange px-4 py-2 text-sm font-bold text-white">
          Add New Product
        </Link>
      </div>
      <div className="mb-4 grid gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-2 xl:grid-cols-4">
        <input
          value={filters.search}
          onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value, page: 1 }))}
          placeholder="Search products"
          className="rounded-xl border border-slate-200 px-3 py-2"
        />
        <select
          value={filters.category}
          onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value, page: 1 }))}
          className="rounded-xl border border-slate-200 px-3 py-2"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.name}>{category.name}</option>
          ))}
        </select>
        <select
          value={filters.status}
          onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value, page: 1 }))}
          className="rounded-xl border border-slate-200 px-3 py-2"
        >
          <option value="">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="DISABLED">Disabled</option>
        </select>
        <select
          value={filters.sort}
          onChange={(event) => setFilters((current) => ({ ...current, sort: event.target.value, page: 1 }))}
          className="rounded-xl border border-slate-200 px-3 py-2"
        >
          <option value="">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <Loading label="Loading products..." />
      ) : products.length === 0 ? (
        <EmptyState title="No products found" description="Add a product or change the filters." />
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="min-w-[920px] w-full text-left text-sm">
            <thead className="bg-mist text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">
                    <div className="flex min-w-[220px] items-center gap-3">
                      <img src={imageUrl(product.images?.[0])} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold text-navy">{product.name} {product.capacity}</p>
                        <p className="text-xs text-slate-400">{product.id}{product.featured ? ' · Featured' : ''}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">{product.category}</td>
                  <td className="px-4 py-3">{formatPrice(product.price)}</td>
                  <td className="px-4 py-3">{product.rating}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${product.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {product.status === 'ACTIVE' ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link to={`/admin/products/${product.id}`} className="font-semibold text-navy">Edit</Link>
                      <button type="button" onClick={() => toggleStatus(product)} className="font-semibold text-orange">
                        {product.status === 'ACTIVE' ? 'Disable' : 'Enable'}
                      </button>
                      <button type="button" onClick={() => toggleFeatured(product)} className="font-semibold text-slate-600">
                        {product.featured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button type="button" onClick={() => setPendingDelete(product)} className="font-semibold text-red-600">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between text-sm">
        <p className="text-slate-500">{pagination.total} products</p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={filters.page <= 1}
            onClick={() => setFilters((current) => ({ ...current, page: current.page - 1 }))}
            className="rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-2 py-1.5">Page {pagination.page} of {pagination.pages}</span>
          <button
            type="button"
            disabled={filters.page >= pagination.pages}
            onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))}
            className="rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete product?"
        message="This will permanently delete the product and its images."
        confirmLabel="Delete"
        danger
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
