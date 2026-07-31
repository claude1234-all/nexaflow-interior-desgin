import { Box, Clock, Gem, Receipt, Sparkles, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Image from 'next/image'
import { Parallax, StaggerGroup, StaggerItem } from '@/components/motion-primitives'
import { SectionHeading } from '@/components/section-heading'
import { differentiators } from '@/lib/site-data'

const icons: Record<string, LucideIcon> = {
  gem: Gem,
  users: Users,
  receipt: Receipt,
  clock: Clock,
  sparkles: Sparkles,
  box: Box,
}

export function WhyNexaFlow() {
  return (
    <section
      id="why-nexaflow"
      className="relative scroll-mt-24 overflow-hidden border-y border-border bg-card/30 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why NexaFlow"
              title={
                <>
                  The studio clients hand their <span className="italic text-primary">second</span>{' '}
                  property to.
                </>
              }
              description="Design talent is common. What clients stay for is the operating discipline behind it — costed, scheduled and warrantied."
            />

            <Parallax distance={36} className="mt-12 hidden lg:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
                <Image
                  src="/images/project-master-suite.png"
                  alt="A finished master suite showing NexaFlow's material layering and lighting detail"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,color-mix(in_oklab,var(--background)_80%,transparent)_100%)]"
                />
                <div className="glass absolute bottom-5 left-5 right-5 rounded-2xl p-5">
                  <p className="font-serif text-lg">Two-year workmanship warranty</p>
                  <p className="mt-2 font-sans text-sm text-muted-foreground">
                    On everything our workshop builds and installs.
                  </p>
                </div>
              </div>
            </Parallax>
          </div>

          <StaggerGroup className="grid gap-5 sm:grid-cols-2" stagger={0.08}>
            {differentiators.map((item) => {
              const Icon = icons[item.icon]
              return (
                <StaggerItem key={item.title}>
                  <article className="group glass h-full rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/45">
                    <Icon
                      className="size-6 text-primary transition-transform duration-500 group-hover:scale-110"
                      aria-hidden
                    />
                    <h3 className="mt-6 font-serif text-xl tracking-tight">{item.title}</h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </article>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}
