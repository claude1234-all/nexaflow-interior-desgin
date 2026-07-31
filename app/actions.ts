'use server'

export type EnquiryState = {
  status: 'idle' | 'success' | 'error'
  message: string
  fieldErrors?: Record<string, string>
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitEnquiry(
  _prevState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const projectType = String(formData.get('projectType') ?? '').trim()
  const budget = String(formData.get('budget') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const fieldErrors: Record<string, string> = {}
  if (name.length < 2) fieldErrors.name = 'Please enter your full name.'
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = 'Please enter a valid email address.'
  if (phone.replace(/\D/g, '').length < 7) fieldErrors.phone = 'Please enter a reachable phone number.'
  if (message.length < 10) fieldErrors.message = 'Tell us a little more about the space.'

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 'error',
      message: 'Please correct the highlighted fields.',
      fieldErrors,
    }
  }

  console.log('[v0] New NexaFlow enquiry:', { name, email, phone, projectType, budget })

  return {
    status: 'success',
    message: `Thank you, ${name.split(' ')[0]}. A senior designer will reply within one business day.`,
  }
}
