
import ServicePageTemplate from '../../components/ServicePageTemplate'
import { getServiceById } from '../../config/services'

export default function ExteriorPainting() {
  const service = getServiceById('exterior-painting')

  if (!service) return null

  return <ServicePageTemplate {...service} />
}
