'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquareText,
  PenSquare,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { ChatbotWidget } from '@/components/chatbot-widget'
import { site } from '@/lib/site-data'

type InquiryStatus = 'New' | 'Qualified' | 'Booked'

type Inquiry = {
  id: number
  client: string
  service: string
  budget: string
  status: InquiryStatus
}

type ReviewItem = {
  id: number
  client: string
  body: string
  status: 'Approved' | 'Pending'
}

type ReviewMood = 'luxury' | 'warm' | 'thrilled' | 'calm'

const defaultInquiries: Inquiry[] = [
  { id: 1, client: 'Amina Khan', service: 'Luxury villa renovation', budget: 'AED 380K', status: 'New' },
  { id: 2, client: 'Daniel & Sara', service: 'Penthouse styling', budget: 'AED 240K', status: 'Qualified' },
  { id: 3, client: 'Rashid Al Maktoum', service: 'Office fit-out', budget: 'AED 620K', status: 'Booked' },
]

const defaultReviews: ReviewItem[] = [
  {
    id: 1,
    client: 'Amina',
    body:
      'The process felt seamless from concept to handover. Every detail was considered, and the final result feels calm, luxurious and beautifully personal.',
    status: 'Approved',
  },
  {
    id: 2,
    client: 'Daniel',
    body:
      'We loved the clarity, craftsmanship and speed of execution. The studio transformed our home into a space that feels elevated and effortless.',
    status: 'Pending',
  },
]

const reviewTemplates: Record<ReviewMood, (name: string, service: string) => string> = {
  luxury: (name, service) => `We are genuinely impressed by the level of luxury and detail in ${service}. The studio created a space that feels effortless, elevated and beautifully refined. ${name}, we would absolutely recommend NexaFlow for any client who values craftsmanship and calm design.`,
  warm: (name, service) => `The experience with NexaFlow was warm, thoughtful and refreshingly smooth. ${service} came together beautifully with attention to detail and a clear sense of personality. ${name} would happily recommend them to anyone looking for a trusted design partner.`,
  thrilled: (name, service) => `We are thrilled with the outcome of ${service}. The team delivered a stunning result with excellent communication, strong vision and beautiful execution. It felt like every detail was handled with care.`,
  calm: (name, service) => `The entire journey felt calm, organised and inspiring. ${service} was handled with confidence, clarity and a strong understanding of how we wanted to live and work in the space.`,
}

export function AdminDashboard() {
  const [inquiries, setInquiries] = useState<Inquiry[]>(defaultInquiries)
  const [reviews, setReviews] = useState<ReviewItem[]>(defaultReviews)
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'chatbot'>('overview')
  const [reviewMood, setReviewMood] = useState<ReviewMood>('warm')
  const [reviewService, setReviewService] = useState('Full-home interior design')
  const [reviewName, setReviewName] = useState('Client name')
  const [generatedReview, setGeneratedReview] = useState(defaultReviews[0].body)
  const [copyState, setCopyState] = useState('Copy')

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('nexaflow-admin-dashboard')
      if (!raw) return
      const parsed = JSON.parse(raw)
      if (parsed.inquiries) setInquiries(parsed.inquiries)
      if (parsed.reviews) setReviews(parsed.reviews)
    } catch {
      // Ignore malformed storage data.
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem(
      'nexaflow-admin-dashboard',
      JSON.stringify({ inquiries, reviews }),
    )
  }, [inquiries, reviews])

  const heroStats = useMemo(
    () => [
      { label: 'Open leads', value: inquiries.filter((item) => item.status !== 'Booked').length },
      { label: 'Pending reviews', value: reviews.filter((item) => item.status === 'Pending').length },
      { label: 'Booked this month', value: inquiries.filter((item) => item.status === 'Booked').length },
    ],
    [inquiries, reviews],
  )

  const advanceInquiry = (id: number) => {
    setInquiries((current) =>
      current.map((inquiry) => {
        if (inquiry.id !== id) return inquiry
        const nextStatus: InquiryStatus = inquiry.status === 'New' ? 'Qualified' : 'Booked'
        return { ...inquiry, status: nextStatus }
      }),
    )
  }

  const approveReview = (id: number) => {
    setReviews((current) =>
      current.map((review) => (review.id === id ? { ...review, status: 'Approved' } : review)),
    )
  }

  const generateReview = () => {
    const draft = reviewTemplates[reviewMood](reviewName || 'Client', reviewService)
    setGeneratedReview(draft)
    setCopyState('Copy')
  }

  const copyReview = async () => {
    await navigator.clipboard.writeText(generatedReview)
    setCopyState('Copied')
    window.setTimeout(() => setCopyState('Copy'), 1400)
  }

  const openGoogleMaps = () => {
    window.open(
      'https://www.google.com/maps/search/?api=1&query=NexaFlow+Interior+Designs+Dubai',
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(214,174,94,0.16),transparent_34%)] px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="glass rounded-[28px] border border-border/70 p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
                <Sparkles className="size-3.5" />
                Operations centre
              </div>
              <h1 className="mt-4 font-serif text-3xl sm:text-4xl">
                NexaFlow admin dashboard
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                Monitor inquiries, manage google review drafts, stay on top of the support chatbot and present a polished client experience from one place.
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/70 px-4 py-3 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Studio contact</p>
              <p>{site.phone}</p>
              <p>{site.whatsapp}</p>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {heroStats.map((stat) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl border border-border/70 p-5"
            >
              <p className="text-3xl font-semibold text-primary">{stat.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </motion.article>
          ))}
        </section>

        <section className="flex flex-wrap gap-2">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'reviews', label: 'Review generator' },
            { key: 'chatbot', label: 'Chatbot controls' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as 'overview' | 'reviews' | 'chatbot')}
              className={`rounded-full px-4 py-2 text-sm transition ${activeTab === tab.key ? 'bg-primary text-primary-foreground' : 'bg-card/80 text-muted-foreground hover:text-foreground'}`}
            >
              {tab.label}
            </button>
          ))}
        </section>

        {activeTab === 'overview' && (
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <section className="glass rounded-[28px] border border-border/70 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-primary">Live inquiries</p>
                  <h2 className="mt-2 font-serif text-2xl">Lead management</h2>
                </div>
                <div className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">{inquiries.length} active</div>
              </div>
              <div className="mt-6 space-y-3">
                {inquiries.map((inquiry) => (
                  <div key={inquiry.id} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-medium text-foreground">{inquiry.client}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{inquiry.service}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-primary">
                          {inquiry.budget}
                        </span>
                        <span className="rounded-full border border-border/70 px-3 py-1 text-xs text-muted-foreground">
                          {inquiry.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => advanceInquiry(inquiry.id)}
                          className="rounded-full bg-card px-3 py-2 text-sm text-foreground transition hover:bg-accent"
                        >
                          Advance
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass rounded-[28px] border border-border/70 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-primary">Review pipeline</p>
                  <h2 className="mt-2 font-serif text-2xl">Google review status</h2>
                </div>
                <div className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">{reviews.filter((item) => item.status === 'Pending').length} pending</div>
              </div>
              <div className="mt-6 space-y-3">
                {reviews.map((review) => (
                  <div key={review.id} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">{review.client}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{review.body}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`rounded-full px-3 py-1 text-xs ${review.status === 'Approved' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-300'}`}>
                          {review.status}
                        </span>
                        {review.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => approveReview(review.id)}
                            className="rounded-full bg-primary px-3 py-2 text-sm text-primary-foreground"
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <section className="glass rounded-[28px] border border-border/70 p-6">
              <div className="flex items-center gap-2 text-primary">
                <PenSquare className="size-4" />
                <p className="text-sm uppercase tracking-[0.26em]">Create review draft</p>
              </div>
              <h2 className="mt-3 font-serif text-2xl">Google review generator</h2>
              <div className="mt-6 space-y-4">
                <label className="block text-sm text-muted-foreground">
                  <span className="mb-2 block">Mood</span>
                  <select
                    value={reviewMood}
                    onChange={(event) => setReviewMood(event.target.value as ReviewMood)}
                    className="w-full rounded-2xl border border-border/70 bg-background/70 px-3 py-2.5 text-foreground"
                  >
                    <option value="luxury">Luxury</option>
                    <option value="warm">Warm</option>
                    <option value="thrilled">Thrilled</option>
                    <option value="calm">Calm</option>
                  </select>
                </label>
                <label className="block text-sm text-muted-foreground">
                  <span className="mb-2 block">Service</span>
                  <input
                    value={reviewService}
                    onChange={(event) => setReviewService(event.target.value)}
                    className="w-full rounded-2xl border border-border/70 bg-background/70 px-3 py-2.5 text-foreground"
                  />
                </label>
                <label className="block text-sm text-muted-foreground">
                  <span className="mb-2 block">Client name</span>
                  <input
                    value={reviewName}
                    onChange={(event) => setReviewName(event.target.value)}
                    className="w-full rounded-2xl border border-border/70 bg-background/70 px-3 py-2.5 text-foreground"
                  />
                </label>
                <button
                  type="button"
                  onClick={generateReview}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
                >
                  Generate review <ArrowRight className="size-4" />
                </button>
              </div>
            </section>

            <section className="glass rounded-[28px] border border-border/70 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-primary">Prepared copy</p>
                  <h2 className="mt-2 font-serif text-2xl">Paste into Google Maps</h2>
                </div>
                <div className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">AI-style draft</div>
              </div>
              <div className="mt-6 rounded-3xl border border-border/70 bg-background/70 p-4">
                <p className="text-sm leading-7 text-muted-foreground">{generatedReview}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copyReview}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2.5 text-sm text-foreground"
                >
                  <Copy className="size-4" />
                  {copyState}
                </button>
                <button
                  type="button"
                  onClick={openGoogleMaps}
                  className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm text-foreground"
                >
                  <ExternalLink className="size-4" />
                  Open Google Maps profile
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'chatbot' && (
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="glass rounded-[28px] border border-border/70 p-6">
              <div className="flex items-center gap-2 text-primary">
                <MessageSquareText className="size-4" />
                <p className="text-sm uppercase tracking-[0.26em]">Chatbot knowledge</p>
              </div>
              <h2 className="mt-3 font-serif text-2xl">Assistant content controls</h2>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
                  <p className="font-medium text-foreground">Services overview</p>
                  <p className="mt-2">Residential, commercial, hospitality, renovations, turnkey fit-out and custom joinery.</p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
                  <p className="font-medium text-foreground">Pricing</p>
                  <p className="mt-2">Starting consults from AED 1,500. Full design packages and fit-out delivery are quoted case by case.</p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
                  <p className="font-medium text-foreground">Contact</p>
                  <p className="mt-2">Call {site.phone} or message {site.whatsapp} for booking and design planning.</p>
                </div>
              </div>
            </section>

            <section className="glass rounded-[28px] border border-border/70 p-6">
              <ChatbotWidget />
            </section>

            <section className="glass rounded-[28px] border border-border/70 p-6">
              <div className="flex items-center gap-2 text-primary">
                <TrendingUp className="size-4" />
                <p className="text-sm uppercase tracking-[0.26em]">Performance snapshot</p>
              </div>
              <h2 className="mt-3 font-serif text-2xl">What the chatbot should highlight</h2>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-background/70 p-4">
                  <CheckCircle2 className="size-4 text-primary" />
                  <span>Luxury interiors, turnkey delivery and transparent project planning.</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-background/70 p-4">
                  <CheckCircle2 className="size-4 text-primary" />
                  <span>Fast response via WhatsApp, consultation booking and portfolio browsing.</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-background/70 p-4">
                  <CheckCircle2 className="size-4 text-primary" />
                  <span>Flexible pricing and studio experience across Dubai, London, New York and Lahore.</span>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}
