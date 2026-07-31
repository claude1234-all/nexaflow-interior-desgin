import { BeforeAfter } from '@/components/sections/before-after'
import { Contact } from '@/components/sections/contact'
import { Faq } from '@/components/sections/faq'
import { Gallery } from '@/components/sections/gallery'
import { Hero } from '@/components/sections/hero'
import { Portfolio } from '@/components/sections/portfolio'
import { Process } from '@/components/sections/process'
import { Services } from '@/components/sections/services'
import { SiteFooter } from '@/components/sections/site-footer'
import { Stats } from '@/components/sections/stats'
import { Testimonials } from '@/components/sections/testimonials'
import { TrustedBy } from '@/components/sections/trusted-by'
import { WhyNexaFlow } from '@/components/sections/why-nexaflow'
import { AssistantFab } from '@/components/assistant-fab'
import { SiteHeader } from '@/components/site-header'
import { faqs, site } from '@/lib/site-data'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'InteriorDesignBusiness',
      name: site.name,
      description:
        'Luxury interior design and turnkey build studio delivering residential, commercial and hospitality interiors across the UAE, UK, USA and Pakistan.',
      telephone: site.phone,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Studio 1104, Boulevard Plaza Tower 2',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      areaServed: ['United Arab Emirates', 'United Kingdom', 'United States', 'Pakistan'],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '260',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Structured data for rich results
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <Portfolio />
        <BeforeAfter />
        <Process />
        <WhyNexaFlow />
        <Testimonials />
        <Stats />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <AssistantFab />
    </>
  )
}
