
import { ArrowLeft, Brush, Home, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../lib/constants'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const services = [
  {
    number: '01',
    title: 'دهانات داخلية',
    subtitle: 'جمال وراحة داخل كل مساحة',
    description:
      'دهانات داخلية للمنازل والغرف والمجالس، مع الاهتمام بتناسق الألوان وجمال التشطيبات والتفاصيل.',
    image: asset('services/interior-painting/1.webp'),
    icon: Brush,
    path: ROUTES.interiorPainting,
  },
  {
    number: '02',
    title: 'دهانات خارجية',
    subtitle: 'واجهة أنيقة تلفت الأنظار',
    description:
      'دهانات خارجية للمنازل والواجهات والأسوار، بألوان وتشطيبات متنوعة تناسب شكل المبنى.',
    image: asset('services/exterior-painting/1.webp'),
    icon: Home,
    path: ROUTES.exteriorPainting,
  },
  {
    number: '03',
    title: 'الديكورات',
    subtitle: 'تفاصيل تضيف طابعاً مميزاً',
    description:
      'ديكورات داخلية ولمسات جمالية للجدران والمساحات، مع الاهتمام بتناسق الألوان والتصميم.',
    image: asset('services/decorations/1.webp'),
    icon: Sparkles,
    path: ROUTES.decorations,
  },
]

export default function Services() {
  return (
    <section className="services-section section-padding" id="services">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">
            <Sparkles size={16} />
            خدماتنا
          </span>

          <h2>
            حلول الدهانات والديكورات
            <span> لمساحتك</span>
          </h2>

          <p>
            نقدم خدمات الدهانات الداخلية والخارجية والديكورات في الرياض،
            باهتمام بالتفاصيل وتناسق الألوان والمظهر النهائي.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article className="service-card" key={service.number}>
                <Link
                  to={service.path}
                  className="service-card-link"
                  aria-label={`التعرف على خدمة ${service.title}`}
                >
                  <div className="service-image">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />

                    <span className="service-number">
                      {service.number}
                    </span>
                  </div>

                  <div className="service-body">
                    <div className="service-icon">
                      <Icon size={23} />
                    </div>

                    <h3>{service.title}</h3>

                    <p className="service-subtitle">{service.subtitle}</p>

                    <p>{service.description}</p>

                    <span className="service-link">
                      اكتشف الخدمة
                      <ArrowLeft size={17} />
                    </span>
                  </div>
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
