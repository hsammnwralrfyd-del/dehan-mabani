
const processSteps = [
  {
    number: '01',
    title: 'تواصل معنا',
    description: 'تواصل معنا عبر واتساب أو الهاتف وأخبرنا بالخدمة التي تحتاجها.',
  },
  {
    number: '02',
    title: 'تحديد التفاصيل',
    description: 'نتعرف على طبيعة الدهانات أو الديكورات والمساحة المطلوبة.',
  },
  {
    number: '03',
    title: 'الاتفاق على العمل',
    description: 'نتواصل معك لمناقشة تفاصيل الطلب والتكلفة المناسبة.',
  },
  {
    number: '04',
    title: 'تنفيذ العمل',
    description: 'تنفيذ الأعمال المتفق عليها مع الاهتمام بالتفاصيل.',
  },
]

export default function Process() {
  return (
    <section className="process-section section-padding">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow">كيف نعمل؟</div>

          <h2>
            خطوات بسيطة <span>لبداية مشروعك</span>
          </h2>

          <p>من أول تواصل حتى الاتفاق على تفاصيل العمل.</p>
        </div>

        <div className="process-grid">
          {processSteps.map((step) => (
            <article className="process-card" key={step.number}>
              <div className="process-number">{step.number}</div>
              <span className="process-dot" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
