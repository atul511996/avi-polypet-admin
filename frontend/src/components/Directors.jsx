import { useSettings } from '../hooks/useSettings'

const fallbackDirectors = [
  {
    name: 'Priyadarshani Alok',
    role: 'Director',
    photo: '/images/directors/priyadarshani-alok.jpg',
  },
  {
    name: 'Alok Kumar Sinha',
    role: 'Director',
    photo: '/images/directors/alok-kumar-sinha.jpg',
  },
]

export default function Directors() {
  const settings = useSettings()
  const directors = settings.directorProfiles?.length ? settings.directorProfiles : fallbackDirectors

  return (
    <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
      {directors.map((director) => (
        <article key={director.name} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="bg-mist">
            <img
              src={director.photo}
              alt={`${director.name}, ${director.role || 'Director'} of AVI Polypet Private Limited`}
              className="aspect-square w-full object-cover object-center"
            />
          </div>
          <div className="p-5 text-center">
            <h3 className="text-lg font-bold text-navy">{director.name}</h3>
            <p className="mt-1 text-sm font-semibold text-orange">{director.role || 'Director'}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
