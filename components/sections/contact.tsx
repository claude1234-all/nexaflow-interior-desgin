'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useActionState } from 'react'
import { submitEnquiry, type EnquiryState } from '@/app/actions'
import { Reveal } from '@/components/motion-primitives'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const initialState: EnquiryState = { status: 'idle', message: '' }

const fieldClass =
  'w-full rounded-xl border border-input bg-background/40 px-4 py-3.5 font-sans text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground/70 focus:border-primary/70 focus:ring-2 focus:ring-ring'

export function Contact() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState)

  return (
    <section id="contact" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Start a project"
          title={
            <>
              Tell us about the space. The first <span className="italic text-primary">hour</span> is
              on us.
            </>
          }
          description="Share a few details and a senior designer will come back within one business day with next steps and an indicative budget band."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="glass rounded-[2rem] p-7 sm:p-10">
              <AnimatePresence mode="wait">
                {state.status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <CheckCircle2 className="size-12 text-primary" aria-hidden />
                    <h3 className="mt-6 font-serif text-2xl">Enquiry received</h3>
                    <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
                      {state.message}
                    </p>
                    <a
                      href={site.whatsappHref}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <MessageCircle className="size-4" aria-hidden />
                      Message us on WhatsApp
                    </a>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    action={formAction}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid gap-5 sm:grid-cols-2"
                    noValidate
                  >
                    <div className="sm:col-span-1">
                      <label htmlFor="name" className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase">
                        Full name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Amira Haddad"
                        aria-invalid={Boolean(state.fieldErrors?.name)}
                        aria-describedby={state.fieldErrors?.name ? 'name-error' : undefined}
                        className={cn(fieldClass, state.fieldErrors?.name && 'border-destructive')}
                      />
                      {state.fieldErrors?.name && (
                        <p id="name-error" className="mt-2 font-sans text-xs text-destructive">
                          {state.fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-1">
                      <label htmlFor="email" className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        aria-invalid={Boolean(state.fieldErrors?.email)}
                        aria-describedby={state.fieldErrors?.email ? 'email-error' : undefined}
                        className={cn(fieldClass, state.fieldErrors?.email && 'border-destructive')}
                      />
                      {state.fieldErrors?.email && (
                        <p id="email-error" className="mt-2 font-sans text-xs text-destructive">
                          {state.fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-1">
                      <label htmlFor="phone" className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase">
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+971 50 000 0000"
                        aria-invalid={Boolean(state.fieldErrors?.phone)}
                        aria-describedby={state.fieldErrors?.phone ? 'phone-error' : undefined}
                        className={cn(fieldClass, state.fieldErrors?.phone && 'border-destructive')}
                      />
                      {state.fieldErrors?.phone && (
                        <p id="phone-error" className="mt-2 font-sans text-xs text-destructive">
                          {state.fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-1">
                      <label
                        htmlFor="projectType"
                        className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase"
                      >
                        Project type
                      </label>
                      <select id="projectType" name="projectType" defaultValue="Residential" className={fieldClass}>
                        <option>Residential</option>
                        <option>Luxury villa</option>
                        <option>Apartment</option>
                        <option>Office</option>
                        <option>Commercial / hospitality</option>
                        <option>Renovation</option>
                        <option>Custom furniture</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="budget" className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase">
                        Indicative budget
                      </label>
                      <select id="budget" name="budget" defaultValue="AED 250k – 500k" className={fieldClass}>
                        <option>Under AED 250k</option>
                        <option>AED 250k – 500k</option>
                        <option>AED 500k – 1M</option>
                        <option>AED 1M – 3M</option>
                        <option>AED 3M+</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase">
                        About the space
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Size, location, timeline and what you would like it to feel like."
                        aria-invalid={Boolean(state.fieldErrors?.message)}
                        aria-describedby={state.fieldErrors?.message ? 'message-error' : undefined}
                        className={cn(fieldClass, 'resize-none', state.fieldErrors?.message && 'border-destructive')}
                      />
                      {state.fieldErrors?.message && (
                        <p id="message-error" className="mt-2 font-sans text-xs text-destructive">
                          {state.fieldErrors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={pending}
                        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-7 py-4 font-sans text-sm font-medium text-primary-foreground transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_20px_44px_-14px_var(--primary)] disabled:pointer-events-none disabled:opacity-60"
                      >
                        {pending ? 'Sending…' : 'Book Free Consultation'}
                        <ArrowRight
                          className="size-4 transition-transform duration-400 group-hover:translate-x-1"
                          aria-hidden
                        />
                      </button>
                      <p aria-live="polite" className="font-sans text-xs text-muted-foreground">
                        {state.status === 'error' ? state.message : 'No obligation. No sales script.'}
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <ul className="glass grid gap-1 rounded-[2rem] p-4">
                {[
                  { icon: Phone, label: site.phone, href: site.phoneHref, note: 'Studio line' },
                  {
                    icon: MessageCircle,
                    label: site.whatsapp,
                    href: site.whatsappHref,
                    note: 'WhatsApp',
                  },
                  { icon: Mail, label: site.email, href: site.emailHref, note: 'Email' },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="group flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors duration-300 hover:bg-accent"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                        <item.icon className="size-4" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-sans text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
                          {item.note}
                        </span>
                        <span className="mt-1 block font-sans text-sm transition-colors group-hover:text-primary">
                          {item.label}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-4 px-4 py-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                    <MapPin className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-sans text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
                      Studio
                    </span>
                    <span className="mt-1 block font-sans text-sm leading-relaxed">{site.address}</span>
                  </span>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.18} className="flex-1">
              <div className="h-full min-h-[300px] overflow-hidden rounded-[2rem] border border-border">
                <iframe
                  title={`Map showing the ${site.shortName} studio location`}
                  src={site.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[300px] w-full grayscale-[0.4] contrast-[1.05]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
