
import { CheckCircle2, ArrowLeft, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../lib/constants'

export default function About() {
  const features = [
    'دهانات داخلية للمنازل والمساحات المختلفة',
    'دهانات خارجية للواجهات والأسوار',
    'ديكورات ولمسات جمالية للجدران',
    'اهتمام بتناسق الألوان والتفاصيل',
  ]

  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual">
            <div className="about-image-main">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
                alt="تصميم داخلي بألوان وتشطيبات عصرية"
                loading="lazy"
              />
            </div>

            <div className="about-image-small">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=85"
                alt="ديكور داخلي وتناسق الألوان"
                loading="lazy"
              />
            </div>

            <div className="about-stamp">
              <span>دهان مباني</span>
              <strong>الرياض</strong>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">
              <Sparkles size={16} />
              من نحن
            </span>

            <h2>
              دهان مباني
              <span> للدهانات والديكورات</span>
            </h2>

            <p className="about-description">
              نقدم خدمات الدهانات الداخلية والخارجية والديكورات في مدينة
              الرياض، ونهتم بتناسق الألوان وجمال التشطيبات بما يتناسب مع
              طبيعة كل مساحة وذوق العميل.
            </p>

            <p className="about-description">
              نحرص على الاهتمام بالتفاصيل واختيار المظهر المناسب للمنازل
              والواجهات، لتكون النتيجة متناسقة وأنيقة.
            </p>

            <div className="about-checks">
              {features.map((feature) => (
                <div key={feature}>
                  <CheckCircle2 size={20} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Link to={ROUTES.decorations} className="btn btn-dark">
              تعرف على خدماتنا
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
