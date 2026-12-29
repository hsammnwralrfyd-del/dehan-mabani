
import ServicePageTemplate from '../../components/ServicePageTemplate'
import { getServiceById } from '../../config/services'

export default function Decorations() {
  const service = getServiceById('decorations')

  if (!service) return null

  return <ServicePageTemplate {...service} />
}
