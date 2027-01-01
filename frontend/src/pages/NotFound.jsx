import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | AVI Polypet" description="The requested page could not be found." path="/404" noIndex />
      <section className="container-page py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-orange">404</p>
        <h1 className="mt-3 text-4xl font-extrabold text-navy">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you are looking for is unavailable.</p>
        <Link to="/" className="mt-6 inline-flex rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">
          Back to home
        </Link>
      </section>
    </>
  )
}
