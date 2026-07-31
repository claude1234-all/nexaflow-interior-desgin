'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { testimonials } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const go = useCallback((direction: number) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => go(1), 6500)
    return () => clearInterval(timer)
  }, [go, paused])

  const active = testimonials[index]

  return (
    <section aria-labelledby="testimonials-heading" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Client voices"
          align="center"
          title={<span id="testimonials-heading">Words we did not write ourselves.</span>}
          className="items-center"
        />

        <div
          className="relative mx-auto mt-14 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            className="glass relative overflow-hidden rounded-[2rem] px-7 py-12 sm:px-14"
            aria-live="polite"
          >
            <Quote className="mx-auto size-8 text-primary/60" aria-hidden />
            <AnimatePresence mode="wait">
              <motion.figure
                key={active.name}
                initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(10px)' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 text-center"
              >
                <blockquote className="font-serif text-xl leading-[1.5] text-balance sm:text-[1.7rem]">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <div className="mt-9 flex flex-col items-center gap-3">
                  <div className="relative size-14 overflow-hidden rounded-full border border-primary/40">
                    <Image
                      src={active.image}
                      alt={active.name}
                      fill
                      loading="lazy"
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-1" aria-label={`${active.rating} out of 5`}>
                    {Array.from({ length: active.rating }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-3.5 fill-primary text-primary" aria-hidden />
                    ))}
                  </div>
                  <figcaption>
                    <span className="block font-sans text-sm font-medium">{active.name}</span>
                    <span className="mt-1 block font-sans text-xs tracking-[0.14em] text-muted-foreground uppercase">
                      {active.role}
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              className="glass flex size-10 items-center justify-center rounded-full transition-colors hover:border-primary/50 hover:text-primary"
            >
              <span className="sr-only">Previous testimonial</span>
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((item, dotIndex) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-current={dotIndex === index}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-500',
                    dotIndex === index ? 'w-8 bg-primary' : 'w-1.5 bg-border hover:bg-muted-foreground',
                  )}
                >
                  <span className="sr-only">Show testimonial from {item.name}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="glass flex size-10 items-center justify-center rounded-full transition-colors hover:border-primary/50 hover:text-primary"
            >
              <span className="sr-only">Next testimonial</span>
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
