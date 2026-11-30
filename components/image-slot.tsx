import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { imageSlots, type ImageSlotId } from '@/config/images'

export function ImageSlot({
  id,
  className = '',
  sizes,
  onLoad,
  onError,
}: {
  id: ImageSlotId
  className?: string
  sizes?: string
  onLoad?: () => void
  onError?: () => void
}) {
  const slot = imageSlots[id]

  return (
    <figure
      className={`image-slot ${slot.src ? 'image-slot--filled' : ''} ${className}`}
      style={{ aspectRatio: slot.ratio }}
      aria-label={slot.src ? undefined : `Image placeholder: ${id}. ${slot.description}. Recommended size ${slot.size}.`}
    >
      {slot.src ? (
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={sizes ?? slot.sizes}
          preload={slot.priority}
          onLoad={onLoad}
          onError={onError}
          style={{ objectFit: 'cover', objectPosition: slot.objectPosition }}
        />
      ) : (
        <div className="image-slot__content">
          <span className="image-slot__icon" aria-hidden="true">
            <ImageIcon size={20} strokeWidth={1.4} />
          </span>
          <figcaption>
            <span className="image-slot__id">{id}</span>
            <span className="image-slot__description">{slot.description}</span>
            <span className="image-slot__size">Recommended size · {slot.size}</span>
          </figcaption>
        </div>
      )}
    </figure>
  )
}
