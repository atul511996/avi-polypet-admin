import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useSettings } from '../hooks/useSettings'

export default function Footer() {
  const settings = useSettings()
  return (
    <footer className="mt-20 bg-navy text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
            Manufacturer and wholesaler of PET jars and bottles for food storage, packaging, and commercial applications in Patna, Bihar.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-orange">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-white/75">
            <Link to="/about">About Us</Link>
            <Link to="/products">Products</Link>
            <Link to="/why-choose-us">Why Choose Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-orange">Contact</h3>
          <div className="mt-4 space-y-2 text-sm text-white/75">
            <p>{settings.phone}</p>
            <p>{settings.email}</p>
            <p>{settings.address}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {settings.companyName}. CIN {settings.cin || 'U26990BR2022PTC060840'}
      </div>
    </footer>
  )
}
