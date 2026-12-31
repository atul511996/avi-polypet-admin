import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import { publicApi } from '../services/api'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const filters = useMemo(
    () => ({
      search: params.get('search') || '',
      category: params.get('category') || '',
      sort: params.get('sort') || '',
    }),
    [params]
  )

  useEffect(() => {
    publicApi.getCategories().then((res) => setCategories(res.data.data || [])).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    publicApi
      .getProducts(filters)
      .then((res) => {
        setProducts(res.data.data || [])
        setError('')
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [filters])

  function updateFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  return (
    <>
      <Seo
        title="PET Jars and Bottles Catalog | AVI Polypet"
        description="Browse active PET jars, bottles, and food packaging products from AVI Polypet Private Limited."
        path="/products"
      />
      <section className="bg-mist py-12">
        <div className="container-page">
          <h1 className="text-4xl font-extrabold text-navy">Product Catalog</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Explore active PET packaging products. Prices and ratings shown here are demonstration data.
          </p>
        </div>
      </section>
      <section className="container-page py-10">
        <div className="mb-8 grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 md:grid-cols-3">
          <input
            value={filters.search}
            onChange={(event) => updateFilter('search', event.target.value)}
            placeholder="Search products"
            className="rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange"
          />
          <select
            value={filters.category}
            onChange={(event) => updateFilter('category', event.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
          <select
            value={filters.sort}
            onChange={(event) => updateFilter('sort', event.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-orange"
          >
            <option value="">Sort by newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name</option>
          </select>
        </div>

        {loading && <Loading label="Loading products..." />}
        {error && <EmptyState title="Unable to load products" description={error} />}
        {!loading && !error && products.length === 0 && (
          <EmptyState title="No products found" description="Try a different search or category filter." />
        )}
        {!loading && !error && products.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
