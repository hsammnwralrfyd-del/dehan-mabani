
import {
  Paintbrush,
  Phone,
  MessageCircle,
  MapPin,
  ArrowUp,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT, ROUTES } from '../lib/constants'

const footerLinks = [
  { label: 'الرئيسية', path: ROUTES.home },
  { label: 'دهانات داخلية', path: ROUTES.interiorPainting },
  { label: 'دهانات خارجية', path: ROUTES.exteriorPainting },
  { label: 'الديكورات', path: ROUTES.decorations },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to={ROUTES.home} className="brand">
              <span className="brand-symbol">
                <Paintbrush size={25} />
              </span>
              <span className="brand-text">
                <strong>دهان مباني</strong>
                <small>للدهانات والديكورات</small>
              </span>
            </Link>

            <p>
              خدمات الدهانات الداخلية والخارجية والديكورات في الرياض،
              باهتمام بتناسق الألوان وجمال التفاصيل.
            </p>
          </div>

          <div className="footer-links">
            <h3>روابط الموقع</h3>
            {footerLinks.map((link) => (
              <Link to={link.path} key={link.path}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-contact">
            <h3>تواصل معنا</h3>

            <a href={CONTACT.phoneLink} dir="ltr">
              <Phone size={17} />
              0532944374
            </a>

            <a href={CONTACT.whatsappLink}
              target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} />
              واتساب
            </a>

            <span>
              <MapPin size={17} />
              الرياض – حي الروضة – شارع الأمير بندر
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} دهان مباني. جميع الحقوق محفوظة.</p>

          <a href="#root" className="back-to-top" aria-label="العودة للأعلى">
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  )
}
