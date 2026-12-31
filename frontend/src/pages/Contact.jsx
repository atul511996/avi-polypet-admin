import Seo from '../components/Seo'
import EnquiryForm from '../components/EnquiryForm'
import { useSettings } from '../hooks/useSettings'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'

export default function Contact() {
  const settings = useSettings()
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(settings.mapQuery || settings.address)}&output=embed`

  return (
    <>
      <Seo
        title="Contact AVI Polypet Private Limited"
        description="Contact AVI Polypet Private Limited in Patna for PET jar and bottle wholesale enquiries."
        path="/contact"
      />
      <section className="bg-mist py-14">
        <div className="container-page">
          <h1 className="text-4xl font-extrabold text-navy">Contact Us</h1>
          <p className="mt-3 text-slate-600">Reach our team for wholesale PET packaging enquiries.</p>
        </div>
      </section>
      <section className="container-page grid gap-8 py-14 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-100 p-5">
            <h2 className="text-xl font-bold text-navy">{settings.companyName}</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p className="flex gap-2"><Phone size={16} className="mt-0.5 text-orange" /> {settings.phone}</p>
              <p className="flex gap-2"><Mail size={16} className="mt-0.5 text-orange" /> {settings.email}</p>
              <p className="flex gap-2"><Mail size={16} className="mt-0.5 text-orange" /> {settings.alternateEmail}</p>
              <p className="flex gap-2"><MapPin size={16} className="mt-0.5 text-orange" /> {settings.address}</p>
              <p className="flex gap-2"><Clock size={16} className="mt-0.5 text-orange" /> {settings.businessHours}</p>
            </div>
          </div>
          <iframe
            title="AVI Polypet location map"
            src={mapSrc}
            className="h-72 w-full rounded-2xl border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <EnquiryForm />
      </section>
    </>
  )
}
