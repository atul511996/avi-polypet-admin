import Seo from '../components/Seo'
import Directors from '../components/Directors'
import { useSettings } from '../hooks/useSettings'

export default function About() {
  const settings = useSettings()
  return (
    <>
      <Seo
        title="About AVI Polypet Private Limited"
        description="Learn about AVI Polypet Private Limited, a PET jar and bottle manufacturer and wholesaler in Patna, Bihar."
        path="/about"
      />
      <section className="bg-mist py-14">
        <div className="container-page">
          <h1 className="text-4xl font-extrabold text-navy">About Us</h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            AVI Polypet Private Limited manufactures and wholesales PET jars and bottles for food packaging businesses.
          </p>
        </div>
      </section>
      <section className="container-page grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-navy">Company introduction</h2>
          <p className="mt-4 leading-7 text-slate-600">
            {settings.companyName} is based in Patna, Bihar, and focuses on PET packaging for food storage, retail packing, and commercial supply. The company works with wholesale buyers who need consistent jar and bottle formats across multiple capacities.
          </p>
          <p className="mt-3 leading-7 text-slate-600">
            Our product range includes round, square, rectangular, hexagonal, and octagonal PET jars, along with PET bottles for liquid applications. Typical uses include dry fruits, makhana, spices, honey, snacks, and other food products.
          </p>
        </div>
        <div className="rounded-2xl bg-navy p-6 text-white">
          <h2 className="text-xl font-bold">Company details</h2>
          <dl className="mt-4 space-y-3 text-sm text-white/80">
            <div><dt className="font-semibold text-orange">CIN</dt><dd>{settings.cin}</dd></div>
            <div><dt className="font-semibold text-orange">Incorporated</dt><dd>{settings.incorporated}</dd></div>
            <div><dt className="font-semibold text-orange">Directors</dt><dd>{(settings.directors || []).join(' and ')}</dd></div>
            <div><dt className="font-semibold text-orange">Location</dt><dd>{settings.location}</dd></div>
          </dl>
        </div>
      </section>
      <section className="container-page py-12">
        <h2 className="text-center text-2xl font-extrabold text-navy">Directors</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-600">
          AVI Polypet Private Limited is led by directors Priyadarshani Alok and Alok Kumar Sinha.
        </p>
        <div className="mt-6">
          <Directors />
        </div>
      </section>
      <section className="bg-mist py-14">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-navy">Product range</h2>
            <p className="mt-3 leading-7 text-slate-600">
              We supply PET jars and bottles in multiple shapes and capacities for food packaging applications. Catalog listings on this website currently use demonstration photographs, prices, and ratings.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-navy">Our vision</h2>
            <p className="mt-3 leading-7 text-slate-600">
              To be a reliable PET packaging partner for businesses that need quality jars and bottles, practical wholesale supply, and responsive customer service.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
