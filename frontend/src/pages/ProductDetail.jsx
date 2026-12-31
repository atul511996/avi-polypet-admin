import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Seo from '../components/Seo'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import StarRating from '../components/StarRating'
import EnquiryForm from '../components/EnquiryForm'
import { publicApi } from '../services/api'
import { formatPrice, imageUrl } from '../utils/format'
import { productEnquiryMessage, whatsappLink } from '../utils/whatsapp'
import { useSettings } from '../hooks/useSettings'

export default function ProductDetail() {
  const { slug } = useParams()
  const settings = useSettings()
  const [product, setProduct] = useState(null)
  const [activeImage, setActiveImage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    publicApi
      .getProduct(slug)
      .then((res) => {
        setProduct(res.data.data)
        setActiveImage(res.data.data.images?.[0] || '')
        setError('')
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <Loading label="Loading product..." />
  if (error || !product) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="Product not available"
          description={error || 'This product is disabled or does not exist.'}
          action={<Link to="/products" className="rounded-xl bg-navy px-4 py-2 text-sm font-bold text-white">Back to catalog</Link>}
        />
      </div>
    )
  }

  const specs = product.specifications || {}

  return (
    <>
      <Seo
        title={`${product.name} ${product.capacity} | AVI Polypet`}
        description={product.description}
        path={`/products/${product.slug}`}
        image={product.images?.[0]}
      />
      <section className="container-page grid gap-10 py-12 lg:grid-cols-2">
        <div>
          <img
            src={imageUrl(activeImage)}
            alt={`${product.name} ${product.capacity} demonstration photograph`}
            className="h-[460px] w-full rounded-[28px] bg-mist object-cover"
          />
          <div className="mt-4 flex gap-3 overflow-x-auto">
            {(product.images || []).map((image) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(image)}
                className={`overflow-hidden rounded-xl border ${activeImage === image ? 'border-orange' : 'border-slate-200'}`}
              >
                <img src={imageUrl(image)} alt="" className="h-20 w-20 object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-orange">{product.category}</p>
          <h1 className="mt-2 text-4xl font-extrabold text-navy">
            {product.name} {product.capacity}
          </h1>
          <div className="mt-3">
            <StarRating value={product.rating} />
            <p className="mt-1 text-xs text-slate-400">Demonstration rating, not a verified customer review.</p>
          </div>
          <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
          <div className="mt-6 flex items-end gap-3">
            <p className="text-3xl font-extrabold text-navy">{formatPrice(product.price)}</p>
            {product.mrp ? <p className="text-sm text-slate-400 line-through">{formatPrice(product.mrp)}</p> : null}
          </div>
          <p className="mt-1 text-sm text-slate-500">Demo price · Minimum order quantity: {product.minimumOrderQuantity}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            {[
              ['Capacity', product.capacity],
              ['Shape', product.shape],
              ['Material', product.material],
              ['Neck size', product.neckSize],
              ['Colour', product.color],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-mist px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</dt>
                <dd className="mt-1 font-semibold text-navy">{value || '—'}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6">
            <h2 className="text-lg font-bold text-navy">Available specifications</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {Object.entries(specs).map(([key, value]) => (
                <li key={key} className="flex justify-between rounded-lg border border-slate-100 px-3 py-2">
                  <span className="capitalize">{key}</span>
                  <span className="font-semibold text-navy">{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={whatsappLink(settings.whatsapp, productEnquiryMessage(product))}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white"
          >
            <MessageCircle size={18} />
            Enquire Now
          </a>
        </div>
      </section>
      <section className="container-page pb-16">
        <h2 className="mb-4 text-2xl font-extrabold text-navy">Send a product enquiry</h2>
        <EnquiryForm defaultProduct={`${product.name} ${product.capacity}`} />
      </section>
    </>
  )
}
