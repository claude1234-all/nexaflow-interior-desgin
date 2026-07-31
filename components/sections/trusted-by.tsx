import { Reveal } from '@/components/motion-primitives'
import { clients } from '@/lib/site-data'

export function TrustedBy() {
  return (
    <section aria-labelledby="trusted-heading" className="relative border-y border-border py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2
            id="trusted-heading"
            className="text-center font-sans text-[11px] tracking-[0.32em] text-muted-foreground uppercase"
          >
            Trusted by luxury brands, developers &amp; corporate clients
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="relative mt-10">
        <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
            {[...clients, ...clients].map((client, index) => (
              <span
                key={`${client}-${index}`}
                aria-hidden={index >= clients.length}
                className="font-serif text-lg tracking-[0.14em] whitespace-nowrap text-muted-foreground/70 transition-colors duration-500 hover:text-primary sm:text-xl"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
