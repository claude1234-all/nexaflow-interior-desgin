import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { message } = await request.json()

  const text = String(message || '').trim().toLowerCase()

  if (!text) {
    return NextResponse.json({ reply: 'Please tell me what you would like to know about NexaFlow Interiors.' })
  }

  if (text.includes('price') || text.includes('pricing') || text.includes('cost')) {
    return NextResponse.json({
      reply:
        'NexaFlow offers consultation-led services with pricing tailored to the scope of work. Initial consultations start from AED 1,500, while full design and fit-out projects are quoted individually based on size, complexity and timeline.',
    })
  }

  if (text.includes('service') || text.includes('services')) {
    return NextResponse.json({
      reply:
        'We design residential homes, villas, offices, commercial spaces, hospitality venues and turnkey renovation projects with full interior design and build coordination.',
    })
  }

  if (text.includes('contact') || text.includes('whatsapp') || text.includes('call')) {
    return NextResponse.json({
      reply:
        'You can reach us on WhatsApp at +92 308 2982001 or call +971 4 555 0180 for a consultation.',
    })
  }

  if (text.includes('portfolio') || text.includes('project')) {
    return NextResponse.json({
      reply:
        'Our portfolio includes luxury penthouses, boutique hospitality spaces, office fit-outs and bespoke residential renovations crafted across Dubai, London, New York and Lahore.',
    })
  }

  return NextResponse.json({
    reply:
      'NexaFlow Interiors creates refined interior spaces with a strong focus on luxury, functionality and turnkey delivery. Ask me about our services, pricing, portfolio or how to book a consultation.',
  })
}
