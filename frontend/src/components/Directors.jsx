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
    <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
      {directors.map((director) => (
        <article
          key={director.name}
          className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-sm"
        >
          <img
            src={director.photo}
            alt={`${director.name}, ${director.role || 'Director'} of AVI Polypet Private Limited`}
            className="h-24 w-24 shrink-0 rounded-full object-cover object-[center_72%] ring-2 ring-orange/30"
          />
          <div className="min-w-0 text-left">
            <h3 className="truncate text-base font-bold text-navy">{director.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-orange">{director.role || 'Director'}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
