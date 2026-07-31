export const site = {
  name: 'NexaFlow Interior Designs',
  shortName: 'NexaFlow',
  tagline: 'Interiors composed with intent.',
  phone: '+971 4 555 0180',
  phoneHref: 'tel:+97145550180',
  whatsapp: '+92 308 2982001',
  whatsappHref:
    'https://wa.me/923082982001?text=Hello%20NexaFlow%20Interior%20Designs%2C%20I%20would%20like%20to%20book%20a%20consultation.',
  email: 'studio@nexaflow.design',
  emailHref: 'mailto:studio@nexaflow.design',
  address: 'Studio 1104, Boulevard Plaza Tower 2, Downtown Dubai, UAE',
  mapEmbed:
    'https://www.google.com/maps?q=Boulevard+Plaza+Tower+2+Downtown+Dubai&output=embed',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Behance', href: 'https://behance.net' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
} as const

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Studio', href: '#why-nexaflow' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Admin', href: '/admin' },
  { label: 'Contact', href: '#contact' },
] as const

export const heroStats = [
  { value: 480, suffix: '+', label: 'Spaces delivered' },
  { value: 17, suffix: ' yrs', label: 'Studio practice' },
  { value: 96, suffix: '%', label: 'Referral rate' },
] as const

export const clients = [
  'EMAAR HEIGHTS',
  'ARCADIA GROUP',
  'MERIDIAN HOTELS',
  'SOBHA ESTATES',
  'LUMEN CAPITAL',
  'THE ORCHARD CLUB',
  'VANTA DEVELOPERS',
  'MAISON NORTH',
] as const

export type Service = {
  title: string
  description: string
  icon:
    | 'home'
    | 'building'
    | 'briefcase'
    | 'hammer'
    | 'key'
    | 'armchair'
    | 'landmark'
    | 'layout'
}

export const services: Service[] = [
  {
    title: 'Residential Interior',
    description:
      'Full-home concepts where circulation, light and material tell one continuous story.',
    icon: 'home',
  },
  {
    title: 'Commercial Interior',
    description:
      'Retail and hospitality environments engineered for dwell time and brand recall.',
    icon: 'building',
  },
  {
    title: 'Office Design',
    description:
      'Workplaces balancing acoustic comfort, daylight and quiet executive presence.',
    icon: 'briefcase',
  },
  {
    title: 'Renovation',
    description:
      'Structural reworks and refits that respect the original architecture underneath.',
    icon: 'hammer',
  },
  {
    title: 'Turnkey Projects',
    description:
      'One accountable team from first sketch to styled handover — keys and all.',
    icon: 'key',
  },
  {
    title: 'Custom Furniture',
    description:
      'Bespoke joinery and upholstery drawn to the millimetre for your exact space.',
    icon: 'armchair',
  },
  {
    title: 'Luxury Villas',
    description:
      'Estate-scale interiors with layered stone, brass and hand-finished plaster.',
    icon: 'landmark',
  },
  {
    title: 'Apartment Design',
    description:
      'Compact luxury: smart storage, generous light, no compromise on material.',
    icon: 'layout',
  },
]

export type Project = {
  slug: string
  title: string
  category: 'Residential' | 'Commercial' | 'Hospitality' | 'Renovation'
  location: string
  year: string
  area: string
  image: string
  summary: string
  brief: string
  scope: string[]
  span?: 'tall' | 'wide'
}

export const projects: Project[] = [
  {
    slug: 'skyline-penthouse',
    title: 'Skyline Penthouse',
    category: 'Residential',
    location: 'Downtown Dubai, UAE',
    year: '2025',
    area: '6,400 sq ft',
    image: '/images/project-villa-penthouse.png',
    summary: 'Double-height living volume framed in walnut and brass inlay.',
    brief:
      'A duplex penthouse reimagined around a single sculptural stair. We opened the slab to create a double-height salon, then anchored it with book-matched walnut panelling and a brass reveal that runs the full perimeter.',
    scope: ['Space planning', 'Bespoke joinery', 'Lighting design', 'Art curation'],
    span: 'tall',
  },
  {
    slug: 'meridian-executive-floor',
    title: 'Meridian Executive Floor',
    category: 'Commercial',
    location: 'DIFC, Dubai',
    year: '2024',
    area: '11,200 sq ft',
    image: '/images/project-executive-office.png',
    summary: 'A quiet, acoustically tuned workplace for a private capital firm.',
    brief:
      'Ribbed glass partitions keep sightlines generous while holding confidentiality. Deep navy acoustic felt and warm 2700K downlighting replace the glare of a conventional trading floor.',
    scope: ['Workplace strategy', 'Acoustic design', 'Custom desking', 'FF&E'],
  },
  {
    slug: 'the-marble-kitchen',
    title: 'The Marble Kitchen',
    category: 'Renovation',
    location: 'Jumeirah, Dubai',
    year: '2025',
    area: '740 sq ft',
    image: '/images/project-marble-kitchen.png',
    summary: 'Book-matched stone island with matte black cabinetry.',
    brief:
      'A full strip-out and rebuild. The island and backsplash are cut from a single slab so the veining reads continuously across the corner — a detail that took three dry-fits to land.',
    scope: ['Demolition', 'Stone fabrication', 'Cabinetry', 'Integrated lighting'],
  },
  {
    slug: 'linen-master-suite',
    title: 'Linen Master Suite',
    category: 'Residential',
    location: 'Emirates Hills, Dubai',
    year: '2024',
    area: '1,150 sq ft',
    image: '/images/project-master-suite.png',
    summary: 'Channel-tufted headboard wall in raw Belgian linen.',
    brief:
      'The brief was simple: a room that lowers your heart rate. We used a single tonal family, hid every switch plate, and let brass sconces do the work of bedside clutter.',
    scope: ['Upholstery', 'Custom sconces', 'Wardrobe design', 'Styling'],
    span: 'wide',
  },
  {
    slug: 'orchard-club-lobby',
    title: 'Orchard Club Lobby',
    category: 'Hospitality',
    location: 'London, UK',
    year: '2025',
    area: '3,800 sq ft',
    image: '/images/project-boutique-lobby.png',
    summary: 'Curved travertine reception under an oversized brass chandelier.',
    brief:
      'A members club arrival sequence designed as a decompression chamber — fluted timber, terrazzo underfoot, and a lighting curve that warms by 400K between afternoon and evening.',
    scope: ['Concept design', 'Millwork', 'Lighting scenes', 'Procurement'],
  },
  {
    slug: 'walnut-dining-pavilion',
    title: 'Walnut Dining Pavilion',
    category: 'Residential',
    location: 'Lahore, Pakistan',
    year: '2024',
    area: '900 sq ft',
    image: '/images/project-dining-pavilion.png',
    summary: 'A 14-seat solid walnut table beneath a linear brass fixture.',
    brief:
      'Built for a family that hosts weekly. Arched backlit niches hold service ware, and the plaster walls were hand-trowelled on site over eleven days.',
    scope: ['Bespoke table', 'Hand-applied plaster', 'Joinery', 'Lighting'],
  },
]

export const projectCategories = [
  'All',
  'Residential',
  'Commercial',
  'Hospitality',
  'Renovation',
] as const

export const processSteps = [
  {
    step: '01',
    title: 'Consultation',
    description:
      'A studio or on-site session to understand how you actually live, host and work. We leave with a measured survey and a budget band.',
  },
  {
    step: '02',
    title: 'Planning',
    description:
      'Space plans, material boards and a transparent line-item cost model. Nothing moves forward until the numbers are agreed.',
  },
  {
    step: '03',
    title: '3D Design',
    description:
      'Photoreal visualisations and walkthroughs of every room, so you approve the finished space before a single wall is touched.',
  },
  {
    step: '04',
    title: 'Execution',
    description:
      'Our own site team, a locked programme and weekly progress reporting with photography from the floor.',
  },
  {
    step: '05',
    title: 'Delivery',
    description:
      'Deep clean, full styling, snag-free handover and a two-year workmanship warranty on everything we build.',
  },
] as const

export const differentiators = [
  {
    title: 'Premium Materials',
    description:
      'Direct relationships with Italian stone yards and European mills — no substitutions after sign-off.',
    icon: 'gem',
  },
  {
    title: 'Experienced Designers',
    description:
      'Every project is led by a senior designer with a decade-plus of delivered luxury work.',
    icon: 'users',
  },
  {
    title: 'Transparent Pricing',
    description:
      'Line-item costing, open supplier quotes and a written change-order policy from day one.',
    icon: 'receipt',
  },
  {
    title: 'On-time Delivery',
    description:
      '94% of our projects hand over on or before the contracted date, with penalties we hold ourselves to.',
    icon: 'clock',
  },
  {
    title: 'Luxury Finishes',
    description:
      'Hand-trowelled plaster, solid brass hardware and joinery finished by our own workshop.',
    icon: 'sparkles',
  },
  {
    title: '3D Visualisation',
    description:
      'Approve photoreal renders and VR walkthroughs before procurement begins. No surprises.',
    icon: 'box',
  },
] as const

export const testimonials = [
  {
    quote:
      'They redrew our penthouse three times until the light was right. That patience is why we handed them two more properties.',
    name: 'Amira Haddad',
    role: 'Private client — Downtown Dubai',
    image: '/images/client-1.png',
    rating: 5,
  },
  {
    quote:
      'The executive floor came in ahead of programme and under the approved budget. Our board noticed before our staff did.',
    name: 'Daniyal Rehman',
    role: 'Managing Director, Lumen Capital',
    image: '/images/client-2.png',
    rating: 5,
  },
  {
    quote:
      'Every material sample arrived labelled, costed and on time. I have never worked with a studio this organised.',
    name: 'Sana Qureshi',
    role: 'Development Lead, Arcadia Group',
    image: '/images/client-3.png',
    rating: 5,
  },
] as const

export const stats = [
  { value: 480, suffix: '+', label: 'Projects completed' },
  { value: 14, suffix: '', label: 'Cities served' },
  { value: 17, suffix: '', label: 'Years of practice' },
  { value: 1200, suffix: '+', label: 'Happy clients' },
] as const

export const galleryImages = [
  {
    src: '/images/project-villa-penthouse.png',
    alt: 'Double-height penthouse salon with walnut panelling and brass inlay',
    ratio: 'tall' as const,
  },
  {
    src: '/images/project-marble-kitchen.png',
    alt: 'Designer kitchen with book-matched marble island and matte black cabinetry',
    ratio: 'wide' as const,
  },
  {
    src: '/images/project-master-suite.png',
    alt: 'Master bedroom with channel-tufted linen headboard wall and brass sconces',
    ratio: 'square' as const,
  },
  {
    src: '/images/project-boutique-lobby.png',
    alt: 'Members club lobby with curved travertine reception and brass chandelier',
    ratio: 'tall' as const,
  },
  {
    src: '/images/project-dining-pavilion.png',
    alt: 'Formal dining room with solid walnut table and linear brass light fixture',
    ratio: 'wide' as const,
  },
  {
    src: '/images/project-executive-office.png',
    alt: 'Executive office with ribbed glass partitions and navy acoustic panelling',
    ratio: 'square' as const,
  },
  {
    src: '/images/transform-after.png',
    alt: 'Completed apartment living room with fluted wood feature wall',
    ratio: 'square' as const,
  },
  {
    src: '/images/hero-living-room.png',
    alt: 'Luxury living room at dusk with floor to ceiling windows and brass accents',
    ratio: 'wide' as const,
  },
]

export const faqs = [
  {
    question: 'What does a NexaFlow project typically cost?',
    answer:
      'Full-home interiors generally start around AED 550 per sq ft for a considered fit-out and rise with the material palette. After the first consultation you receive a line-item cost model — not a single lump-sum figure — so you can see exactly where budget sits and adjust before we begin.',
  },
  {
    question: 'How long does a full interior take?',
    answer:
      'An apartment refit usually runs 10–14 weeks from approved design. Villas and commercial floors sit between 4 and 8 months depending on structural scope and lead times on imported stone and joinery. Your programme is fixed in the contract with weekly reporting against it.',
  },
  {
    question: 'Do you work outside the UAE?',
    answer:
      'Yes. We currently deliver in the UAE, the UK, the USA and Pakistan. International projects are led by a senior designer from our Dubai studio with a vetted local contractor, plus scheduled site visits at every milestone.',
  },
  {
    question: 'Can I keep some of my existing furniture?',
    answer:
      'Absolutely, and we encourage it. Pieces with meaning anchor a room. We photograph and measure anything you want to retain during the survey, then design the palette around it — reupholstering where it helps.',
  },
  {
    question: 'Will I see the design before construction starts?',
    answer:
      'Always. Every project includes photoreal 3D visualisations of each room and a VR walkthrough on request. Procurement does not begin until you have signed off the renders and the final material board.',
  },
  {
    question: 'Do you offer turnkey delivery including styling?',
    answer:
      'Yes. Turnkey covers demolition, MEP coordination, joinery, FF&E procurement, art, soft styling and a deep clean before handover. You receive the keys to a finished, photographed, ready-to-live-in space.',
  },
] as const
