'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { projectCategories, projects } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function Portfolio() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>('All')
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="portfolio" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                A portfolio measured in <span className="italic text-primary">details</span>, not
                square feet.
              </>
            }
          />
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass flex flex-wrap gap-1 rounded-full p-1.5"
          >
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active === category}
                onClick={() => setActive(category)}
                className={cn(
                  'relative rounded-full px-4 py-2 font-sans text-xs tracking-[0.12em] uppercase transition-colors duration-300',
                  active === category
                    ? 'text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active === category && (
                  <motion.span
                    layoutId="portfolio-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
                <span className="relative">{category}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-14 grid auto-rows-[300px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.94, filter: 'blur(12px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.94, filter: 'blur(12px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'group relative overflow-hidden rounded-3xl border border-border',
                  project.span === 'tall' && 'sm:row-span-2',
                  project.span === 'wide' && 'lg:col-span-2',
                )}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.summary}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_28%,color-mix(in_oklab,var(--background)_92%,transparent)_100%)]"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-7">
                  <span className="font-sans text-[10px] tracking-[0.28em] text-primary uppercase">
                    {project.category} · {project.year}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl tracking-tight">{project.title}</h3>
                  <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground transition-all duration-500 sm:max-h-0 sm:translate-y-2 sm:overflow-hidden sm:opacity-0 sm:group-hover:max-h-24 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    {project.summary}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background/40 px-4 py-2 font-sans text-xs tracking-[0.14em] uppercase backdrop-blur-md transition-colors duration-300 hover:border-primary hover:text-primary"
                  >
                    View project
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
