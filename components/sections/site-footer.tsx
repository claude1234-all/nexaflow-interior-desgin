'use client'

import { ArrowUpRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Logo } from '@/components/logo'
import { Reveal } from '@/components/motion-primitives'
import { navLinks, services, site } from '@/lib/site-data'

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="relative border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1.1fr]">
            <div>
              <div className="flex items-center gap-3">
                <Logo className="h-9 w-9" />
                <span className="font-serif text-lg tracking-wide">
                  Nexa<span className="text-primary">Flow</span>
                </span>
              </div>
              <p className="mt-6 max-w-xs font-sans text-sm leading-relaxed text-muted-foreground">
                A design and build studio composing residences, workplaces and hospitality
                interiors across the UAE, UK, USA and Pakistan.
              </p>
              <div aria-hidden className="mt-8 h-px w-24 hairline" />
            </div>

            <nav aria-label="Footer navigation">
              <h2 className="font-sans text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Studio
              </h2>
              <ul className="mt-5 grid gap-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-sans text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="font-sans text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
                Services
              </h2>
              <ul className="mt-5 grid gap-3">
                {services.slice(0, 5).map((service) => (
                  <li key={service.title}>
                    <a
                      href="#services"
                      className="font-sans text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-xl">The quarterly letter</h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                Four issues a year: finished projects, material discoveries, nothing else.
              </p>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  setSubscribed(true)
                }}
                className="mt-6 flex items-center gap-2 rounded-full border border-input bg-background/40 p-1.5 transition-colors focus-within:border-primary/60"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 font-sans text-sm outline-none placeholder:text-muted-foreground/70"
                />
                <button
                  type="submit"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 hover:scale-105"
                >
                  <span className="sr-only">Subscribe</span>
                  {subscribed ? (
                    <Check className="size-4" aria-hidden />
                  ) : (
                    <ArrowUpRight className="size-4" aria-hidden />
                  )}
                </button>
              </form>
              <p aria-live="polite" className="mt-3 min-h-5 font-sans text-xs text-primary">
                {subscribed ? 'You are on the list. Welcome.' : ''}
              </p>

              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-xs tracking-[0.16em] text-muted-foreground uppercase transition-colors duration-300 hover:text-primary"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-sans text-xs text-muted-foreground">
            {site.tagline} · Dubai · London · New York · Lahore
          </p>
        </div>
      </div>
    </footer>
  )
}
