
export interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  ogImage?: string
}

export const defaultSEO = {
  title: 'دهانات وديكورات الرياض | دهان مباني',
  description:
    'دهان مباني لخدمات الدهانات الداخلية والخارجية والديكورات في الرياض، حي الروضة وشارع الأمير بندر. نهتم بتناسق الألوان وجمال التشطيبات.',
  keywords:
    'دهان مباني، دهانات الرياض، معلم دهانات الرياض، دهانات داخلية، دهانات خارجية، ديكورات الرياض، دهانات حي الروضة، دهانات شارع الأمير بندر',
}

export function generateMetadata(props: SEOProps = {}) {
  const title = props.title
    ? `${props.title} | دهان مباني`
    : defaultSEO.title

  const description = props.description || defaultSEO.description
  const keywords = props.keywords || defaultSEO.keywords

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      images: props.ogImage ? [{ url: props.ogImage }] : [],
    },
  }
}
