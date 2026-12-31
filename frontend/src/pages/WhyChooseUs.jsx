import Seo from '../components/Seo'
import { CheckCircle2 } from 'lucide-react'

const reasons = [
  { title: 'Multiple packaging solutions', text: 'Jars and bottles in several shapes and capacities for different packing needs.' },
  { title: 'Attractive product designs', text: 'Clear PET formats that present food products neatly on retail shelves.' },
  { title: 'Suitable for different food packaging applications', text: 'Useful for dry fruits, spices, makhana, honey, snacks, and similar products.' },
  { title: 'Wholesale enquiries', text: 'Share your required quantity, capacity, and shape for wholesale pricing support.' },
  { title: 'Customer-focused service', text: 'Direct communication for product selection, MOQ, and order discussions.' },
]

export default function WhyChooseUs() {
  return (
    <>
      <Seo
        title="Why Choose AVI Polypet"
        description="Why businesses choose AVI Polypet Private Limited for PET jars, bottles, and wholesale food packaging."
        path="/why-choose-us"
      />
      <section className="bg-mist py-14">
        <div className="container-page">
          <h1 className="text-4xl font-extrabold text-navy">Why Choose Us</h1>
          <p className="mt-3 max-w-2xl text-slate-600">Practical PET packaging support for wholesale and commercial buyers.</p>
        </div>
      </section>
      <section className="container-page grid gap-5 py-14 md:grid-cols-2">
        {reasons.map((reason) => (
          <div key={reason.title} className="rounded-2xl border border-slate-100 p-6 shadow-sm">
            <CheckCircle2 className="text-orange" />
            <h2 className="mt-4 text-xl font-bold text-navy">{reason.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{reason.text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
