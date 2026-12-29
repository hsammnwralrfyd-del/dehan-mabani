
import ServicePageTemplate from '../../components/ServicePageTemplate'
import { getServiceById } from '../../config/services'

export default function Restoration() {
  const service = getServiceById('restoration')

  if (!service) return null

  return <ServicePageTemplate {...service} />
}
