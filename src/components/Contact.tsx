
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react'
import { CONTACT } from '../lib/constants'

const contactItems = [
  {
    icon: Phone,
    title: 'رقم التواصل',
    value: '0532944374',
    href: CONTACT.phoneLink,
  },
  {
    icon: MessageCircle,
    title: 'واتساب',
    value: 'تواصل معنا مباشرة',
    href: CONTACT.whatsappLink,
  },
]

export default function Contact() {
  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-content">
            <span className="eyebrow">
              <Sparkles size={16} />
              تواصل معنا
            </span>

            <h2>
              يسعدنا تواصلك
              <span> لطلب خدمات الدهانات والديكورات</span>
            </h2>

            <p>
              للاستفسار عن الدهانات الداخلية والخارجية والديكورات،
              تواصل معنا وسنسعد بالرد على استفسارك.
            </p>

            <div className="contact-details">
              {contactItems.map((item) => {
                const Icon = item.icon

                return (
                  <a
                    className="contact-detail"
                    href={item.href}
                    key={item.title}
                    target={item.title === 'واتساب' ? '_blank' : undefined}
                    rel={item.title === 'واتساب' ? 'noopener noreferrer' : undefined}
                  >
                    <span className="contact-detail-icon">
                      <Icon size={21} />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.value}</small>
                    </span>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="contact-location-card">
            <div className="contact-location-icon">
              <MapPin size={30} />
            </div>

            <span className="contact-location-label">موقع الخدمة</span>

            <h3>الرياض</h3>

            <p>حي الروضة – شارع الأمير بندر</p>

            <div className="contact-location-note">
              <Clock size={18} />
              <span>تواصل معنا للاستفسار عن المواعيد</span>
            </div>

            <a className="btn btn-gold" href={CONTACT.whatsappLink}
              target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
