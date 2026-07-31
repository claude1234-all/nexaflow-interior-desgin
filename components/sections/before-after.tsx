'use client'

import { MoveHorizontal } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'
import { Reveal } from '@/components/motion-primitives'
import { SectionHeading } from '@/components/section-heading'

export function BeforeAfter() {
  const [position, setPosition] = useState(52)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }, [])

  return (
    <section aria-labelledby="transformation-heading" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Before / after"
          align="center"
          title={
            <span id="transformation-heading">
              A bare shell, <span className="italic text-primary">eleven weeks</span> later.
            </span>
          }
          description="Drag the handle to reveal the finished apartment — same window, same footprint, an entirely different life."
          className="mx-auto items-center"
        />

        <Reveal delay={0.12} className="mt-14">
          <div
            ref={containerRef}
            onPointerDown={(event) => {
              dragging.current = true
              event.currentTarget.setPointerCapture(event.pointerId)
              updateFromClientX(event.clientX)
            }}
            onPointerMove={(event) => {
              if (!dragging.current) return
              updateFromClientX(event.clientX)
            }}
            onPointerUp={() => {
              dragging.current = false
            }}
            className="relative aspect-[16/10] w-full cursor-ew-resize touch-none overflow-hidden rounded-3xl border border-border select-none"
          >
            <Image
              src="/images/transform-after.png"
              alt="The completed apartment living room with warm oak floors and a fluted wood feature wall"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src="/images/transform-before.png"
                alt="The same living room before work began: bare plaster walls and exposed concrete floor"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-cover"
              />
              <span className="absolute top-5 left-5 rounded-full bg-background/70 px-3 py-1.5 font-sans text-[10px] tracking-[0.24em] uppercase backdrop-blur-md">
                Before
              </span>
            </div>
            <span className="absolute top-5 right-5 rounded-full bg-primary px-3 py-1.5 font-sans text-[10px] tracking-[0.24em] text-primary-foreground uppercase">
              After
            </span>

            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-primary"
              style={{ left: `${position}%` }}
            >
              <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_30px_-8px_var(--primary)]">
                <MoveHorizontal className="size-5" aria-hidden />
              </span>
            </div>

            <label className="sr-only" htmlFor="before-after-range">
              Reveal amount of the before image
            </label>
            <input
              id="before-after-range"
              type="range"
              min={0}
              max={100}
              value={Math.round(position)}
              onChange={(event) => setPosition(Number(event.target.value))}
              className="absolute inset-x-0 bottom-4 mx-auto w-[70%] cursor-pointer opacity-0 focus-visible:opacity-100"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
