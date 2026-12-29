
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
  X,
  Maximize2,
  Paintbrush,
  Palette,
} from 'lucide-react'

import { CONTACT, getWhatsAppLink } from '../lib/constants'

interface ServicePageTemplateProps {
  number: string
  title: string
  subtitle: string
  description: string
  image: string
  features: string[]
  gallery: {
    image: string
    title: string
  }[]
  whatsappMessage: string
}

export default function ServicePageTemplate({
  number,
  title,
  subtitle,
  description,
  image,
  features,
  gallery,
  whatsappMessage,
}: ServicePageTemplateProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const whatsappLink = getWhatsAppLink(whatsappMessage)

  const showPrevious = () => {
    if (selectedImage === null) return
    setSelectedImage(
      (selectedImage - 1 + gallery.length) % gallery.length,
    )
  }

  const showNext = () => {
    if (selectedImage === null) return
    setSelectedImage((selectedImage + 1) % gallery.length)
  }

  return (
    <main className="service-detail-page" dir="rtl">

      {/* Hero */}
      <section className="service-hero">
        <div className="service-hero-background">
          <img src={image} alt="" />
          <div className="service-hero-shade" />
        </div>

        <div className="container service-hero-container">
          <div className="service-breadcrumb">
            <Link to="/">الرئيسية</Link>
            <ArrowLeft size={14} />
            <span>{title}</span>
          </div>

          <div className="service-hero-main">
            <div className="service-hero-copy">
              <span className="service-kicker">
                <Sparkles size={17} />
                دهان مباني | الرياض
              </span>

              <span className="service-hero-number">
                {number} / خدماتنا
              </span>

              <h1>{title}</h1>

              <p className="service-hero-subtitle">
                {subtitle}
              </p>

              <p className="service-hero-description">
                {description}
              </p>

              <div className="service-hero-buttons">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-btn-primary"
                >
                  <MessageCircle size={19} />
                  اطلب الخدمة الآن
                  <ArrowLeft size={17} />
                </a>

                <a
                  href={CONTACT.phoneLink}
                  className="service-btn-secondary"
                >
                  <Phone size={18} />
                  اتصل بنا
                </a>
              </div>

              <div className="service-hero-location">
                <span />
                الرياض – حي الروضة – شارع الأمير بندر
              </div>
            </div>

            <div className="service-hero-image">
              <img src={image} alt={title} />
              <div className="service-image-caption">
                <div>
                  <small>دهان مباني</small>
                  <strong>{title}</strong>
                </div>
                <Sparkles size={23} />
              </div>
            </div>
          </div>

          <div className="service-hero-bottom">
            <span>01 — {title}</span>
            <span>دهانات وديكورات الرياض</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="service-intro-section">
        <div className="container">
          <div className="service-intro-grid">
            <div className="service-intro-heading">
              <span className="service-section-kicker">
                <span />
                تعرف على الخدمة
              </span>

              <h2>
                عناية بالتفاصيل
                <span> وجمال في النتيجة</span>
              </h2>
            </div>

            <div className="service-intro-description">
              <p>{description}</p>
              <div className="service-intro-signature">
                <Paintbrush size={20} />
                <span>دهان مباني للدهانات والديكورات</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="service-features-section">
        <div className="container">
          <div className="service-section-heading">
            <span className="service-section-kicker">
              <span />
              تفاصيل الخدمة
            </span>

            <h2>
              ما الذي <span>نقدمه؟</span>
            </h2>

            <p>
              تعرف على أبرز الأعمال والتفاصيل المرتبطة بخدمة {title}.
            </p>
          </div>

          <div className="service-features-grid">
            {features.map((feature, index) => (
              <article className="service-feature-card" key={feature}>
                <div className="service-feature-top">
                  <span className="service-feature-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="service-feature-check">
                    <Check size={19} />
                  </span>
                </div>

                <div className="service-feature-icon">
                  {index % 2 === 0 ? (
                    <Paintbrush size={23} />
                  ) : (
                    <Palette size={23} />
                  )}
                </div>

                <h3>{feature}</h3>
                <span className="service-feature-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="service-gallery-section">
        <div className="container">
          <div className="service-gallery-heading">
            <div>
              <span className="service-section-kicker">
                <span />
                معرض الصور
              </span>

              <h2>
                أفكار تلهم <span>مساحتك</span>
              </h2>

              <p>
                مجموعة من الصور والأفكار المتعلقة بخدمة {title}.
              </p>
            </div>

            <div className="service-gallery-count">
              <strong>{String(gallery.length).padStart(2, '0')}</strong>
              <span>صور إلهامية</span>
            </div>
          </div>

          <div className="service-gallery-grid">
            {gallery.map((item, index) => (
              <button
                type="button"
                className={`service-gallery-item service-gallery-item-${index + 1}`}
                key={`${item.image}-${index}`}
                onClick={() => setSelectedImage(index)}
                aria-label={`عرض صورة ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <span className="service-gallery-overlay">
                  <span>{item.title}</span>
                  <span className="service-gallery-zoom">
                    <Maximize2 size={19} />
                  </span>
                </span>
              </button>
            ))}
          </div>

          <p className="service-gallery-note">
            الصور المعروضة نماذج إلهامية للتصاميم والتشطيبات.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="service-cta-section">
        <div className="container">
          <div className="service-cta-card">
            <div className="service-cta-decoration">
              <Sparkles size={110} />
            </div>

            <div className="service-cta-content">
              <span className="service-cta-kicker">
                <CheckCircle2 size={17} />
                دهان مباني – الرياض
              </span>

              <h2>
                هل تبحث عن
                <span> {title}؟</span>
              </h2>

              <p>
                يسعدنا استقبال استفسارك ومناقشة تفاصيل الخدمة التي تحتاجها.
              </p>

              <div className="service-cta-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-btn-primary"
                >
                  <MessageCircle size={19} />
                  تواصل عبر واتساب
                  <ArrowLeft size={17} />
                </a>

                <a
                  href={CONTACT.phoneLink}
                  className="service-cta-phone"
                >
                  <Phone size={18} />
                  0532944374
                </a>
              </div>
            </div>

            <div className="service-cta-number">
              {number}
            </div>
          </div>
        </div>
      </section>

      {/* Back to home */}
      <div className="service-back-section">
        <div className="container">
          <Link to="/" className="service-back-home">
            <ArrowRight size={18} />
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && gallery[selectedImage] && (
        <div
          className="service-lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="معرض الصور"
        >
          <button
            type="button"
            className="service-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="إغلاق"
          >
            <X size={27} />
          </button>

          <button
            type="button"
            className="service-lightbox-nav service-lightbox-prev"
            onClick={(event) => {
              event.stopPropagation()
              showPrevious()
            }}
            aria-label="الصورة السابقة"
          >
            <ArrowRight size={26} />
          </button>

          <div
            className="service-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={gallery[selectedImage].image}
              alt={gallery[selectedImage].title}
            />
            <p>{gallery[selectedImage].title}</p>
          </div>

          <button
            type="button"
            className="service-lightbox-nav service-lightbox-next"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
            aria-label="الصورة التالية"
          >
            <ArrowLeft size={26} />
          </button>
        </div>
      )}
    </main>
  )
}
