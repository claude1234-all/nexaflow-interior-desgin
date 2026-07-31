'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { Reveal } from '@/components/motion-primitives'
import { SectionHeading } from '@/components/section-heading'
import { galleryImages } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const ratioClass = {
  tall: 'aspect-[3/4]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
} as const

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const step = useCallback((direction: number) => {
    setLightbox((current) => {
      if (current === null) return current
      return (current + direction + galleryImages.length) % galleryImages.length
    })
  }, [])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, step])

  return (
    <section id="gallery" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              Fragments from the <span className="italic text-primary">floor</span>.
            </>
          }
          description="Material studies, finished rooms and details worth a second look."
        />

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {galleryImages.map((image, index) => (
            <Reveal key={image.src + index} delay={(index % 3) * 0.06} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightbox(index)}
                className={cn(
                  'group relative block w-full overflow-hidden rounded-3xl border border-border',
                  ratioClass[image.ratio],
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-background/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Expand className="size-4" aria-hidden />
                  </span>
                </span>
                <span className="sr-only">Open larger view: {image.alt}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-background/92 p-4 backdrop-blur-xl sm:p-10"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="glass absolute top-5 right-5 flex size-11 items-center justify-center rounded-full"
            >
              <span className="sr-only">Close viewer</span>
              <X className="size-4" aria-hidden />
            </button>

            <motion.figure
              key={lightbox}
              initial={{ opacity: 0, scale: 0.94, filter: 'blur(14px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border">
                <Image
                  src={galleryImages[lightbox].src}
                  alt={galleryImages[lightbox].alt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-5 text-center font-sans text-sm text-muted-foreground">
                {galleryImages[lightbox].alt}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                step(-1)
              }}
              className="glass absolute left-4 flex size-11 items-center justify-center rounded-full sm:left-8"
            >
              <span className="sr-only">Previous image</span>
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                step(1)
              }}
              className="glass absolute right-4 flex size-11 items-center justify-center rounded-full sm:right-8"
            >
              <span className="sr-only">Next image</span>
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
