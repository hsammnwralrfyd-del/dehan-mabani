
import { useState } from 'react'
import { Images, X, ChevronRight, ChevronLeft } from 'lucide-react'

const galleryImages = [
  {
    src: '/gallery/1.webp',
    alt: 'دهانات داخلية بألوان هادئة',
    title: 'دهانات داخلية',
  },
  {
    src: '/gallery/2.webp',
    alt: 'تصميم وألوان جدران داخلية',
    title: 'تنسيق الألوان',
  },
  {
    src: '/gallery/3.webp',
    alt: 'دهانات خارجية لواجهات المباني',
    title: 'دهانات خارجية',
  },
  {
    src: '/gallery/4.webp',
    alt: 'واجهة مبنى بتشطيب أنيق',
    title: 'تشطيبات الواجهات',
  },
  {
    src: '/gallery/5.webp',
    alt: 'ديكورات جدران عصرية',
    title: 'ديكورات عصرية',
  },
  {
    src: '/gallery/6.webp',
    alt: 'ديكور داخلي وتناسق الألوان',
    title: 'لمسات جمالية',
  },
  {
    src: '/gallery/7.webp',
    alt: 'ألوان وتشطيبات داخلية',
    title: 'جمال التفاصيل',
  },
  {
    src: '/gallery/8.webp',
    alt: 'دهانات وديكورات للمباني',
    title: 'أناقة المساحات',
  },
]

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<number | null>(null)

  const showPrevious = () => {
    if (activeImage === null) return
    setActiveImage(
      (activeImage - 1 + galleryImages.length) % galleryImages.length,
    )
  }

  const showNext = () => {
    if (activeImage === null) return
    setActiveImage((activeImage + 1) % galleryImages.length)
  }

  return (
    <section className="gallery-section section-padding" id="gallery">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">
            <Images size={16} />
            معرض الصور
          </span>

          <h2>
            أفكار للدهانات والديكورات
            <span> تلهم مساحتك</span>
          </h2>

          <p>
            مجموعة من الصور والأفكار التي توضح تنوع ألوان الدهانات
            والديكورات الداخلية والخارجية.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <button
              className="gallery-item"
              type="button"
              key={item.src}
              onClick={() => setActiveImage(index)}
              aria-label={`عرض صورة ${item.title}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="gallery-overlay">
                <strong>{item.title}</strong>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeImage !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
          onClick={() => setActiveImage(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="إغلاق"
          >
            <X size={27} />
          </button>

          <button
            className="lightbox-nav lightbox-prev"
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showPrevious()
            }}
            aria-label="الصورة السابقة"
          >
            <ChevronRight size={30} />
          </button>

          <img
            src={galleryImages[activeImage].src}
            alt={galleryImages[activeImage].alt}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="lightbox-nav lightbox-next"
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
            aria-label="الصورة التالية"
          >
            <ChevronLeft size={30} />
          </button>
        </div>
      )}
    </section>
  )
}
