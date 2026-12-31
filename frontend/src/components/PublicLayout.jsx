import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import { useSettings } from '../hooks/useSettings'

export default function PublicLayout() {
  const settings = useSettings()
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="bg-orange/10 px-4 py-2 text-center text-xs font-medium text-navy">
        {settings.demoNotice}
      </div>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
