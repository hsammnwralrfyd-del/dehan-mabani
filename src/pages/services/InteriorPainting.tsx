
import ServicePageTemplate from '../../components/ServicePageTemplate'
import { getServiceById } from '../../config/services'

export default function InteriorPainting() {
  const service = getServiceById('interior-painting')

  if (!service) return null

  return <ServicePageTemplate {...service} />
}
