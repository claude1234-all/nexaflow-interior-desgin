'use client'

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from '@/components/motion-primitives'
import { SectionHeading } from '@/components/section-heading'
import { processSteps } from '@/lib/site-data'

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 78%', 'end 55%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })
  const scaleY = useTransform(progress, [0, 1], [0, 1])

  return (
    <section id="process" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              Five stages. No <span className="italic text-primary">grey areas</span>.
            </>
          }
          description="Every project follows the same sequence, with a written deliverable and your sign-off at the end of each stage."
        />

        <ol ref={ref} className="relative mt-16 ml-4 sm:ml-8">
          <div aria-hidden className="absolute top-2 -left-px h-full w-px bg-border" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute top-2 -left-px h-full w-px origin-top bg-primary"
          />

          {processSteps.map((step, index) => (
            <li key={step.step} className="relative pb-14 pl-10 last:pb-0 sm:pl-16">
              <Reveal delay={index * 0.05}>
                <span
                  aria-hidden
                  className="absolute top-2 -left-[7px] size-3.5 rounded-full border-2 border-primary bg-background"
                />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-8">
                  <span className="font-serif text-3xl text-primary/70 sm:w-20">{step.step}</span>
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">{step.title}</h3>
                    <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
