
import { MessageCircle, ArrowLeft, Sparkles } from 'lucide-react'
import { CONTACT } from '../lib/constants'

export default function Quote() {
  return (
    <section className="quote-section">
      <div className="container">
        <div className="quote-content">
          <div className="quote-copy">
            <span className="eyebrow">
              <Sparkles size={16} />
              دعنا نبدأ معاً
            </span>

            <h2>
              هل تبحث عن لمسة
              <span> جمالية لمبناك؟</span>
            </h2>

            <p>
              تواصل معنا للاستفسار عن خدمات الدهانات الداخلية والخارجية
              والديكورات في الرياض.
            </p>
          </div>

          <a
            className="btn btn-gold"
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={19} />
            تواصل عبر واتساب
            <ArrowLeft size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
