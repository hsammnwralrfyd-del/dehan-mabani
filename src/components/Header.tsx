
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Menu,
  X,
  Paintbrush,
  Phone,
  MessageCircle,
  MapPin,
} from 'lucide-react'
import { CONTACT, ROUTES } from '../lib/constants'

const navigation = [
  { label: 'الرئيسية', path: ROUTES.home },
  { label: 'دهانات داخلية', path: ROUTES.interiorPainting },
  { label: 'دهانات خارجية', path: ROUTES.exteriorPainting },
  { label: 'الديكورات', path: ROUTES.decorations },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <div className="top-bar">
        <div className="container">
          <span>
            <MapPin size={14} />
            الرياض - حي الروضة - شارع الأمير بندر
          </span>

          <span>دهانات وديكورات باهتمام بأدق التفاصيل</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <Link
            to={ROUTES.home}
            className="brand"
            onClick={closeMenu}
            aria-label="دهان مباني - الرئيسية"
          >
            <span className="brand-symbol">
              <Paintbrush size={25} />
            </span>

            <span className="brand-text">
              <strong>دهان مباني</strong>
              <small>للدهانات والديكورات</small>
            </span>
          </Link>

          <nav
            className={`main-nav ${isMenuOpen ? 'is-open' : ''}`}
            aria-label="القائمة الرئيسية"
          >
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="header-phone"
              href={CONTACT.phoneLink}
              dir="ltr"
              aria-label="اتصل بنا"
            >
              <Phone size={17} />
              <span>{CONTACT.phone}</span>
            </a>

            <a
              className="header-whatsapp"
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} />
              <span>تواصل معنا</span>
            </a>
          </div>

          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
    </>
  )
}
