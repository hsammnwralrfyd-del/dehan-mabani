
export interface Service {
  id: string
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

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const services: Service[] = [
  {
    id: 'interior-painting',
    number: '01',
    title: 'دهانات داخلية',
    subtitle: 'ألوان تضفي جمالاً وراحة على المساحات',
    description:
      'دهانات داخلية للمنازل والغرف والمجالس في الرياض، مع الاهتمام بتناسق الألوان واختيار التشطيبات المناسبة لطبيعة كل مساحة.',
    image: asset('services/interior-painting/1.webp'),
    features: [
      'دهانات غرف النوم والمعيشة',
      'دهانات المجالس والصالات',
      'تنسيق ألوان المساحات الداخلية',
      'اختيار التشطيبات المناسبة',
      'تجديد مظهر الجدران الداخلية',
    ],
    gallery: [
      { image: asset('services/interior-painting/1.webp'), title: 'دهانات غرف المعيشة' },
      { image: asset('services/interior-painting/2.webp'), title: 'ألوان عصرية للمنازل' },
      { image: asset('services/interior-painting/3.webp'), title: 'دهانات داخلية' },
      { image: asset('services/interior-painting/4.webp'), title: 'تشطيبات داخلية' },
    ],
    whatsappMessage:
      'السلام عليكم، أرغب في الاستفسار عن خدمة الدهانات الداخلية في الرياض.',
  },
  {
    id: 'exterior-painting',
    number: '02',
    title: 'دهانات خارجية',
    subtitle: 'ألوان وتشطيبات تبرز جمال الواجهات',
    description:
      'دهانات خارجية للمنازل والواجهات والأسوار في الرياض، مع الاهتمام بتناسق الألوان والمظهر النهائي بما يناسب تصميم المبنى.',
    image: asset('services/exterior-painting/1.webp'),
    features: [
      'دهانات واجهات المنازل',
      'دهانات واجهات الفلل',
      'دهانات الأسوار الخارجية',
      'تنسيق ألوان الواجهات',
      'اختيار التشطيبات الخارجية',
    ],
    gallery: [
      { image: asset('services/exterior-painting/1.webp'), title: 'واجهات منازل' },
      { image: asset('services/exterior-painting/2.webp'), title: 'دهانات خارجية' },
      { image: asset('services/exterior-painting/3.webp'), title: 'تشطيبات الواجهات' },
      { image: asset('services/exterior-painting/4.webp'), title: 'ألوان واجهات عصرية' },
    ],
    whatsappMessage:
      'السلام عليكم، أرغب في الاستفسار عن خدمة الدهانات الخارجية في الرياض.',
  },
  {
    id: 'decorations',
    number: '03',
    title: 'الديكورات',
    subtitle: 'تفاصيل جمالية تضيف طابعاً مميزاً لمساحتك',
    description:
      'ديكورات داخلية في الرياض، مع الاهتمام بتناسق الألوان والتفاصيل الجمالية واختيار المظهر المناسب لطبيعة المساحة.',
    image: asset('services/decorations/1.webp'),
    features: [
      'ديكورات داخلية للمنازل',
      'تنسيق الألوان والتفاصيل',
      'لمسات جمالية للجدران',
      'أفكار تناسب مختلف المساحات',
      'تشطيبات ديكورية',
    ],
    gallery: [
      { image: asset('services/decorations/1.webp'), title: 'ديكورات داخلية عصرية' },
      { image: asset('services/decorations/2.webp'), title: 'لمسات ديكورية' },
      { image: asset('services/decorations/3.webp'), title: 'تصاميم داخلية' },
      { image: asset('services/decorations/4.webp'), title: 'ديكورات للمنازل' },
    ],
    whatsappMessage:
      'السلام عليكم، أرغب في الاستفسار عن خدمات الديكورات في الرياض.',
  },
]

export const getServiceById = (id: string): Service | undefined => {
  return services.find((service) => service.id === id)
}
