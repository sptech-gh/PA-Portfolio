import { Resend } from 'resend'

export interface ContactEmailPayload {
  name: string
  email: string
  subject?: string
  message: string
}

export async function sendContactNotification(payload: ContactEmailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_EMAIL

  // Email is not configured (see .env.example) — treat as failed so the caller can surface an error.
  if (!apiKey || !to) {
    return false
  }

  const resend = new Resend(apiKey)

  try {
    // Resend does not throw on API errors (invalid key, unverified domain, etc.);
    // it returns { data, error }. We must inspect `error` or failures look like successes.
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? 'noreply@example.com',
      to,
      replyTo: payload.email,
      subject: `Portfolio contact: ${payload.subject ?? 'New message'}`,
      text: `From: ${payload.name} <${payload.email}>\n\n${payload.message}`,
    })

    return error === null
  } catch {
    return false
  }
}
