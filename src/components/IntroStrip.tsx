
import {
  Paintbrush,
  Palette,
  Sparkles,
  MapPin,
} from 'lucide-react'

const highlights = [
  {
    icon: Paintbrush,
    title: 'دهانات داخلية',
    description: 'ألوان وتشطيبات للمساحات الداخلية',
  },
  {
    icon: Palette,
    title: 'دهانات خارجية',
    description: 'مظهر أنيق لواجهات المباني',
  },
  {
    icon: Sparkles,
    title: 'ديكورات عصرية',
    description: 'لمسات جمالية وتفاصيل مميزة',
  },
  {
    icon: MapPin,
    title: 'نخدم الرياض',
    description: 'حي الروضة وشارع الأمير بندر',
  },
]

export default function IntroStrip() {
  return (
    <section className="intro-strip" aria-label="مميزات خدماتنا">
      <div className="container">
        <div className="intro-grid">
          {highlights.map((item) => {
            const Icon = item.icon

            return (
              <div className="intro-item" key={item.title}>
                <div className="intro-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
