
import { MessageCircle, Phone } from 'lucide-react'

import { CONTACT } from '../lib/constants'

export default function FloatingWhatsApp() {
  return (
    <div className="floating-buttons">
      <a
        href={CONTACT.whatsappLink}
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="تواصل معنا عبر واتساب"
      >
        <MessageCircle size={24} />
      </a>
      <a
        href={CONTACT.phoneLink}
        className="floating-phone"
        aria-label="اتصل بنا"
      >
        <Phone size={24} />
      </a>
    </div>
  )
}
