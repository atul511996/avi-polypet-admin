import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, CheckCircle2, Package, ShieldCheck, Truck, Users } from 'lucide-react'
import Seo from '../components/Seo'
import JsonLd from '../components/JsonLd'
import { useSettings } from '../hooks/useSettings'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import Directors from '../components/Directors'
import { publicApi } from '../services/api'
import { imageUrl } from '../utils/format'

const highlights = [
  { icon: ShieldCheck, title: 'Quality Packaging', text: 'Food-grade PET jars and bottles designed for safe storage and presentation.' },
  { icon: Boxes, title: 'Multiple Sizes & Designs', text: 'Round, square, rectangular, hexagonal, octagonal jars and PET bottles.' },
  { icon: Truck, title: 'Wholesale Supply', text: 'Reliable wholesale quantities for distributors, brands, and food businesses.' },
  { icon: Users, title: 'Customer Satisfaction', text: 'Responsive support for product selection, MOQ, and commercial enquiries.' },
]

const reasons = [
  'Multiple packaging solutions.',
  'Attractive product designs.',
  'Suitable for different food packaging applications.',
  'Wholesale enquiries.',
  'Customer-focused service.',
]

export default function Home() {
  const settings = useSettings()
  const [featured, setFeatured] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([publicApi.getFeatured(), publicApi.getCategories()])
      .then(([featuredRes, categoryRes]) => {
        setFeatured(featuredRes.data.data || [])
        setCategories(categoryRes.data.data || [])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Seo
        title={settings.seoTitle || 'AVI Polypet Private Limited | PET Jar & Bottle Manufacturer in Patna'}
        description={settings.seoDescription || 'AVI Polypet Private Limited manufactures and wholesales PET jars and bottles for food packaging in Patna, Bihar.'}
        path="/"
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: settings.companyName || 'AVI Polypet Private Limited',
          url: 'https://avipolypet.in/',
          logo: 'https://avipolypet.in/images/logo.png',
          image: 'https://avipolypet.in/images/logo.png',
          telephone: '+91-8210035866',
          email: settings.email || 'avipolypetpatna@gmail.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: settings.address,
            addressLocality: 'Patna',
            addressRegion: 'Bihar',
            postalCode: '800007',
            addressCountry: 'IN',
          },
        }}
      />

      <section className="bg-mist">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange">Patna, Bihar</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-navy md:text-5xl">
              AVI Polypet Private Limited
            </h1>
            <p className="mt-3 text-xl font-semibold text-navy/80">
              Premium PET Packaging Solutions for Every Business
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Manufacturer and wholesaler of high-quality PET jars and bottles designed for food storage, packaging, and commercial applications.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white hover:bg-orange-600">
                Explore Products
              </Link>
              <Link to="/contact" className="rounded-xl border border-navy px-5 py-3 text-sm font-bold text-navy hover:bg-navy hover:text-white">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/demo-hero-pet-packaging.jpg"
              alt="Demonstration photograph of PET jars and bottles"
              className="h-[420px] w-full rounded-[28px] object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-6 rounded-2xl bg-white px-4 py-3 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-wide text-orange">Wholesale catalog</p>
              <p className="text-sm font-bold text-navy">PET jars & bottles</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-4 py-16 md:grid-cols-2 xl:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <item.icon className="text-orange" />
            <h2 className="mt-4 text-lg font-bold text-navy">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-mist py-16">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-orange">Catalog</p>
              <h2 className="mt-2 text-3xl font-extrabold text-navy">Featured Products</h2>
            </div>
            <Link to="/products" className="hidden items-center gap-1 text-sm font-bold text-navy md:inline-flex">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          {loading ? (
            <Loading label="Loading featured products..." />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
        <img
          src="/uploads/products/demo-round-pet-jar.jpg"
          alt="Demonstration photograph of a round PET jar"
          className="h-[380px] w-full rounded-[28px] object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-orange">About Company</p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy">AVI Polypet Private Limited</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            AVI Polypet Private Limited is a PET jar and bottle manufacturer and wholesaler based in Patna, Bihar. Incorporated on 30 November 2022, the company supplies packaging solutions for food storage and commercial applications.
          </p>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Directors Priyadarshani Alok and Alok Kumar Sinha lead a customer-focused wholesale business serving brands, traders, and food businesses that need dependable PET packaging.
          </p>
          <Link to="/about" className="mt-6 inline-flex rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">
            Learn more about us
          </Link>
        </div>
      </section>

      <section className="bg-mist py-12">
        <div className="container-page">
          <p className="text-center text-sm font-bold uppercase tracking-wide text-orange">Leadership</p>
          <h2 className="mt-2 text-center text-2xl font-extrabold text-navy">Directors</h2>
          <div className="mt-6">
            <Directors />
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-page">
          <h2 className="text-3xl font-extrabold text-navy">Product Categories</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="card-hover overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <img src={imageUrl(category.image)} alt={`${category.name} demonstration photograph`} className="h-44 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-navy">{category.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="text-3xl font-extrabold text-navy">Why Choose Us</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {reasons.map((reason) => (
            <div key={reason} className="flex items-start gap-3 rounded-2xl border border-slate-100 p-5">
              <CheckCircle2 className="mt-0.5 text-orange" size={20} />
              <p className="font-medium text-navy">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-8">
        <div className="rounded-[28px] bg-navy px-6 py-12 text-center text-white md:px-12">
          <Package className="mx-auto text-orange" />
          <h2 className="mt-4 text-3xl font-extrabold">Looking for reliable PET packaging solutions? Contact our team today.</h2>
          <Link to="/contact" className="mt-6 inline-flex rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}
