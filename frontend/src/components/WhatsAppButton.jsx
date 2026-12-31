import { MessageCircle } from 'lucide-react'
import { useSettings } from '../hooks/useSettings'
import { generalEnquiryMessage, whatsappLink } from '../utils/whatsapp'

export default function WhatsAppButton() {
  const settings = useSettings()
  return (
    <a
      href={whatsappLink(settings.whatsapp, generalEnquiryMessage())}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
    >
      <MessageCircle size={26} />
    </a>
  )
}
