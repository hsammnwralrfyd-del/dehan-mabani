
export const CONTACT = {
  phone: '0532944374',
  whatsappNumber: '966532944374',
  get phoneLink() {
    return `tel:${this.phone}`
  },
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}`
  },
}

export function getWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`
  if (message) {
    return `${base}?text=${encodeURIComponent(message)}`
  }
  return base
}

export const ROUTES = {
  home: '/',
  interiorPainting: '/interior-painting',
  exteriorPainting: '/exterior-painting',
  decorations: '/decorations',
}
