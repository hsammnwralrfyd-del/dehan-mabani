import { useState } from 'react'

export function useLightbox() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const openLightbox = (image: string) => {
    setSelectedImage(image)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  return {
    selectedImage,
    openLightbox,
    closeLightbox,
  }
}
