
import { MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react'
import { CONTACT } from '../lib/constants'

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={19} />
            <span>دهانات وديكورات بلمسة عصرية</span>
          </div>

          <h1>
            دهان مباني
            <br />
            <span>جمال الألوان يبدأ من التفاصيل</span>
          </h1>

          <p>
            نقدم خدمات الدهانات الداخلية والخارجية والديكورات في الرياض،
            مع الاهتمام بتناسق الألوان وجمال التشطيبات وتفاصيل كل مساحة.
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-gold"
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} />
              تواصل عبر واتساب
            </a>

            <a className="btn btn-outline-light" href={CONTACT.phoneLink}>
              <Phone size={19} />
              اتصل بنا
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={18} />
            <span>الرياض – حي الروضة – شارع الأمير بندر</span>
          </div>
        </div>
      </div>

      <div className="hero-side-note" aria-hidden="true">
        <span className="side-line" />
        <span>دهانات وديكورات الرياض</span>
      </div>

      <a
        className="scroll-indicator"
        href="#services"
        aria-label="انتقل إلى الخدمات"
      >
        <span />
      </a>
    </section>
  )
}
