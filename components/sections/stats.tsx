import { Counter } from '@/components/counter'
import { StaggerGroup, StaggerItem } from '@/components/motion-primitives'
import { stats } from '@/lib/site-data'

export function Stats() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="relative isolate overflow-hidden border-y border-border py-20 sm:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            'radial-gradient(70% 120% at 50% 0%, color-mix(in oklab, var(--primary) 12%, transparent) 0%, transparent 68%)',
        }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="stats-heading" className="sr-only">
          NexaFlow by the numbers
        </h2>
        <StaggerGroup className="grid grid-cols-2 gap-10 lg:grid-cols-4" stagger={0.1}>
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="group text-center">
                <p className="font-serif text-[clamp(2.75rem,6vw,4.5rem)] leading-none tracking-tight transition-colors duration-500 group-hover:text-primary">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <div aria-hidden className="mx-auto mt-5 h-px w-10 bg-primary/50" />
                <p className="mt-5 font-sans text-[11px] tracking-[0.24em] text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
