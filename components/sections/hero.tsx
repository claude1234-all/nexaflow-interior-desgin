'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, MoveDown, Ruler, Sparkles, Star } from 'lucide-react'
import { useEffect } from 'react'
import { Counter } from '@/components/counter'
import { TextReveal } from '@/components/motion-primitives'
import { heroStats } from '@/lib/site-data'

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const reduced = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 22, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 22, mass: 0.6 })

  const imageX = useTransform(smoothX, [-0.5, 0.5], [-22, 22])
  const imageY = useTransform(smoothY, [-0.5, 0.5], [-16, 16])
  const cardX = useTransform(smoothX, [-0.5, 0.5], [26, -26])
  const cardY = useTransform(smoothY, [-0.5, 0.5], [18, -18])

  const { scrollYProgress } = useScroll()
  const scrollScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.14])
  const contentY = useTransform(scrollYProgress, [0, 0.3], [0, 110])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0])

  useEffect(() => {
    if (reduced) return
    const onMove = (event: PointerEvent) => {
      pointerX.set(event.clientX / window.innerWidth - 0.5)
      pointerY.set(event.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [pointerX, pointerY, reduced])

  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-32 pb-20"
    >
      {/* Parallax + mouse-tracked backdrop */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { x: imageX, y: imageY, scale: scrollScale }}
        className="absolute inset-[-6%] -z-20"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        >
          <source src="/videos/hero-desktop.mp4" media="(min-width: 768px)" />
          <source src="/videos/hero-mobile.mp4" media="(max-width: 767px)" />
        </video>
      </motion.div>

      {/* Animated gradient overlays */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(103deg,color-mix(in_oklab,var(--background)_94%,transparent)_0%,color-mix(in_oklab,var(--background)_84%,transparent)_42%,color-mix(in_oklab,var(--background)_46%,transparent)_78%,color-mix(in_oklab,var(--background)_58%,transparent)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--background)_0%,transparent_28%,transparent_72%,var(--background)_100%)]"
      />
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-45"
        animate={
          reduced
            ? undefined
            : {
                background: [
                  'radial-gradient(60% 55% at 18% 30%, color-mix(in oklab, var(--primary) 22%, transparent) 0%, transparent 70%)',
                  'radial-gradient(60% 55% at 72% 62%, color-mix(in oklab, var(--primary) 20%, transparent) 0%, transparent 70%)',
                  'radial-gradient(60% 55% at 18% 30%, color-mix(in oklab, var(--primary) 22%, transparent) 0%, transparent 70%)',
                ],
              }
        }
        transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      />

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2"
            >
              <Sparkles className="size-3.5 text-primary" aria-hidden />
              <span className="font-sans text-[11px] tracking-[0.24em] uppercase">
                Dubai · London · New York · Lahore
              </span>
            </motion.div>

            <h1 className="mt-7 font-serif text-[clamp(2.6rem,7vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-balance">
              <TextReveal text="Interiors that hold" />
              <span className="block">
                <TextReveal text="their silence" delay={0.18} />{' '}
                <span className="gold-text italic">
                  <TextReveal text="beautifully." delay={0.34} />
                </span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.55, ease: EASE }}
              className="mt-7 max-w-xl font-sans text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              NexaFlow is a design and build studio composing residences, workplaces
              and hospitality spaces where every material, joint and lumen is
              deliberate — delivered turnkey, on programme, to the millimetre.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.72, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-4 font-sans text-sm font-medium text-primary-foreground transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_20px_44px_-14px_var(--primary)]"
              >
                Book Free Consultation
                <ArrowRight
                  className="size-4 transition-transform duration-400 group-hover:translate-x-1"
                  aria-hidden
                />
              </a>
              <a
                href="#portfolio"
                className="glass group inline-flex items-center gap-2.5 rounded-full px-7 py-4 font-sans text-sm font-medium transition-all duration-400 hover:-translate-y-1 hover:border-primary/50"
              >
                View Portfolio
                <MoveDown
                  className="size-4 text-primary transition-transform duration-400 group-hover:translate-y-1"
                  aria-hidden
                />
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.95 }}
              className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8"
            >
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-serif text-3xl tracking-tight sm:text-4xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <p className="mt-2 font-sans text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Floating glass cards */}
          <motion.div
            style={reduced ? undefined : { x: cardX, y: cardY }}
            className="relative hidden h-130 lg:block"
            aria-hidden={false}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
              className="glass animate-float-slow absolute top-4 right-0 w-75 rounded-3xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-primary/15">
                  <Ruler className="size-5 text-primary" aria-hidden />
                </div>
                <div>
                  <p className="font-serif text-lg">3D before build</p>
                  <p className="font-sans text-xs text-muted-foreground">
                    Approve the room, then we start
                  </p>
                </div>
              </div>
              <div className="mt-5 h-px w-full hairline" />
              <p className="mt-5 font-sans text-sm leading-relaxed text-muted-foreground">
                Photoreal visualisation of every space, signed off before a single
                item is procured.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.72, ease: EASE }}
              className="glass animate-float-slow absolute bottom-6 left-2 w-70 rounded-3xl p-6"
            >
              <div className="flex items-center gap-1.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="mt-4 font-serif text-lg leading-snug">
                &ldquo;Not one detail left to chance.&rdquo;
              </p>
              <p className="mt-3 font-sans text-xs tracking-[0.16em] text-muted-foreground uppercase">
                4.9 average · 260 reviews
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
