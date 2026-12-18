'use server'

import { headers } from 'next/headers'
import { Resend } from 'resend'

import { processContact, type ContactFormState } from '@/lib/contact-request'

export type { ContactFormState }

// Simple in-memory rate limiter (per IP, per process — resets on redeploy)
// For production, use a persistent store (Redis/Upstash) or an edge middleware.
const submissionMap = new Map<string, number[]>()
const WINDOW_MS = 60_000 // 1 minute
const MAX_REQUESTS = 3

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const times = (submissionMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (times.length >= MAX_REQUESTS) return true
  submissionMap.set(ip, [...times, now])
  return false
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Rate limiting
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (isRateLimited(ip)) {
    return {
      status: 'error',
      message: 'Demasiados intentos. Por favor espera un minuto antes de intentar nuevamente.',
    }
  }

  return processContact(formData, mail => new Resend(process.env.RESEND_API_KEY).emails.send(mail))
}
