export type Inquiry = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

export function getInquiryValidationError(inquiry: Inquiry): string | null {
  if (!inquiry.name.trim()) return 'Please enter your name.'
  if (!inquiry.email.trim()) return 'Please enter your email address.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email.trim())) return 'Please enter a valid email address.'
  if (!inquiry.service.trim()) return 'Please choose what you need help with.'
  if (!inquiry.message.trim()) return 'Please add a few details about your project.'
  return null
}

export function isFormSubmitSuccess(httpOk: boolean, result: unknown): boolean {
  return httpOk && typeof result === 'object' && result !== null && 'success' in result && (result.success === true || result.success === 'true')
}
