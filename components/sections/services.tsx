'use client'

import {
  Armchair,
  ArrowUpRight,
  Briefcase,
  Building2,
  Hammer,
  House,
  KeyRound,
  Landmark,
  LayoutPanelLeft,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { StaggerGroup, StaggerItem } from '@/components/motion-primitives'
import { SectionHeading } from '@/components/section-heading'
import { services } from '@/lib/site-data'

const icons: Record<string, LucideIcon> = {
  home: House,
  building: Building2,
  briefcase: Briefcase,
  hammer: Hammer,
  key: KeyRound,
  armchair: Armchair,
  landmark: Landmark,
  layout: LayoutPanelLeft,
}

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Eight disciplines, one <span className="italic text-primary">standard</span> of
              finish.
            </>
          }
          description="Whether it is a single room or an entire tower floor, the same senior team, the same material library and the same obsessive detailing carry the work through."
        />

        <StaggerGroup
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.07}
        >
          {services.map((service) => {
            const Icon = icons[service.icon]
            return (
              <StaggerItem key={service.title}>
                <article className="group glass relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/45">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(120% 80% at 50% 0%, color-mix(in oklab, var(--primary) 16%, transparent) 0%, transparent 70%)',
                    }}
                  />
                  <div className="relative">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 transition-colors duration-500 group-hover:bg-primary/22">
                      <Icon className="size-5 text-primary" aria-hidden />
                    </div>
                    <h3 className="mt-6 font-serif text-xl tracking-tight">{service.title}</h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 font-sans text-xs tracking-[0.16em] text-primary uppercase opacity-0 transition-all duration-500 group-hover:opacity-100">
                      Enquire
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </div>
    </section>
  )
}
