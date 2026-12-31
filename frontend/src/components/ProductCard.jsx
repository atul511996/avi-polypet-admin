import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import StarRating from './StarRating'
import { formatPrice, imageUrl } from '../utils/format'
import { productEnquiryMessage, whatsappLink } from '../utils/whatsapp'
import { useSettings } from '../hooks/useSettings'

export default function ProductCard({ product }) {
  const settings = useSettings()
  const image = imageUrl(product.images?.[0])

  return (
    <article className="card-hover overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <Link to={`/products/${product.slug}`} className="block bg-mist">
        <img
          src={image}
          alt={`${product.name} ${product.capacity} demonstration photograph`}
          loading="lazy"
          className="h-56 w-full object-cover"
        />
      </Link>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-orange">{product.category}</p>
            <h3 className="mt-1 text-lg font-bold text-navy">
              {product.name} {product.capacity}
            </h3>
          </div>
          <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-navy">{product.capacity}</span>
        </div>
        <p className="text-sm text-slate-500">{product.material}</p>
        <StarRating value={product.rating} />
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xl font-extrabold text-navy">{formatPrice(product.price)}</p>
            <p className="text-xs text-slate-400">Demo price · MOQ {product.minimumOrderQuantity}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <Link
            to={`/products/${product.slug}`}
            className="rounded-xl border border-navy px-3 py-2 text-center text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
          >
            View Details
          </Link>
          <a
            href={whatsappLink(settings.whatsapp, productEnquiryMessage(product))}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-orange px-3 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <MessageCircle size={15} />
            Enquire Now
          </a>
        </div>
      </div>
    </article>
  )
}
