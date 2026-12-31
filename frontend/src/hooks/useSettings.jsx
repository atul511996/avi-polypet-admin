import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { publicApi } from '../services/api'

const SettingsContext = createContext(null)

const fallback = {
  companyName: 'AVI Polypet Private Limited',
  shortName: 'AVI Polypet',
  phone: '082100 35866',
  whatsapp: '8210035866',
  email: 'avipolypetpatna@gmail.com',
  alternateEmail: 'avipolypet@gmail.com',
  address: 'Girls Hostel, R.P.G Colony, Behind Krishna Niketan, Jakariyapur, Patna, Bihar – 800007',
  businessHours: 'Monday to Sunday, 9:00 AM to 9:00 PM',
  cin: 'U26990BR2022PTC060840',
  incorporated: '30 November 2022',
  directors: ['Priyadarshani Alok', 'Alok Kumar Sinha'],
  directorProfiles: [
    { name: 'Priyadarshani Alok', role: 'Director', photo: '/images/directors/priyadarshani-alok.jpg' },
    { name: 'Alok Kumar Sinha', role: 'Director', photo: '/images/directors/alok-kumar-sinha.jpg' },
  ],
  logo: '/images/logo.png',
  location: 'Patna, Bihar, India',
  demoNotice:
    'Product photographs, prices, and ratings on this website are demonstration data for catalog presentation. They are not actual AVI Polypet product photographs or verified customer reviews.',
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(fallback)

  useEffect(() => {
    publicApi
      .getSettings()
      .then((res) => setSettings({ ...fallback, ...res.data.data }))
      .catch(() => setSettings(fallback))
  }, [])

  const value = useMemo(() => settings, [settings])
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  return useContext(SettingsContext) || fallback
}
