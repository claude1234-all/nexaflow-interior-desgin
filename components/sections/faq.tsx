'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '@/components/motion-primitives'
import { SectionHeading } from '@/components/section-heading'
import { faqs } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  The things clients ask <span className="italic text-primary">first</span>.
                </>
              }
              description="Still unsure about something? A consultation costs nothing and usually answers everything."
            />
          </div>

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq, index) => {
              const isOpen = open === index
              return (
                <Reveal key={faq.question} delay={index * 0.04}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={cn(
                          'font-serif text-lg transition-colors duration-300 sm:text-xl',
                          isOpen ? 'text-primary' : 'group-hover:text-primary',
                        )}
                      >
                        {faq.question}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          'mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500',
                          isOpen
                            ? 'rotate-45 border-primary bg-primary text-primary-foreground'
                            : 'group-hover:border-primary/60',
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pr-10 pb-7 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
