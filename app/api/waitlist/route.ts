import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

// ---------------------------------------------------------------------------
// In-memory rate limiter (per IP)
// Limits: 3 submissions per IP per 10 minutes
// Note: resets on server restart — good enough for a landing page
// ---------------------------------------------------------------------------
const RATE_LIMIT_MAX = 3
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes

const ipSubmissions = new Map<string, { count: number; windowStart: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const record = ipSubmissions.get(ip)

  if (!record || now - record.windowStart > RATE_LIMIT_WINDOW_MS) {
    // First request or window expired — reset
    ipSubmissions.set(ip, { count: 1, windowStart: now })
    return false
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true
  }

  record.count += 1
  return false
}

// ---------------------------------------------------------------------------
// Input sanitization — strip HTML tags to prevent stored XSS
// ---------------------------------------------------------------------------
function sanitize(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, '') // strip angle brackets — prevents HTML injection
}

// ---------------------------------------------------------------------------
// Strict schema validation
// Only allow known fields, enforce types and length limits
// ---------------------------------------------------------------------------
function validateInput(body: unknown): {
  valid: boolean
  error?: string
  data?: { email: string; name: string; age: string; occupation: string; cookingReason: string }
} {
  // Must be a plain object
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { valid: false, error: 'Invalid request body' }
  }

  // Reject unexpected fields (OWASP: mass assignment protection)
  const allowed = new Set(['email', 'name', 'age', 'occupation', 'cookingReason'])
  for (const key of Object.keys(body as Record<string, unknown>)) {
    if (!allowed.has(key)) {
      return { valid: false, error: 'Unexpected field: ' + key }
    }
  }

  const raw = body as Record<string, unknown>

  // email — required, valid format, max 254 chars (RFC 5321)
  const email = sanitize(raw.email, 254)
  if (!email) return { valid: false, error: 'Email is required' }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return { valid: false, error: 'Invalid email address' }

  // Optional text fields — sanitize and cap length
  const name = sanitize(raw.name, 100)
  const age = sanitize(raw.age, 10)
  const occupation = sanitize(raw.occupation, 100)
  const cookingReason = sanitize(raw.cookingReason, 500)

  return { valid: true, data: { email: email.toLowerCase(), name, age, occupation, cookingReason } }
}

// ---------------------------------------------------------------------------
// POST /api/waitlist
// ---------------------------------------------------------------------------
export async function POST(request: Request) {
  try {
    // 1. Rate limiting — get real IP (works on Vercel)
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
      request.headers.get('x-real-ip') ??
      'unknown'

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in a few minutes.' },
        { status: 429, headers: { 'Retry-After': '600' } }
      )
    }

    // 2. Parse and validate body — reject oversized payloads
    let body: unknown
    try {
      const text = await request.text()
      // Reject bodies over 2KB — prevents memory exhaustion attacks
      if (text.length > 2048) {
        return NextResponse.json({ error: 'Request too large' }, { status: 413 })
      }
      body = JSON.parse(text)
    } catch {
      return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
    }

    // 3. Strict schema validation
    const validation = validateInput(body)
    if (!validation.valid || !validation.data) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    const { email, name, age, occupation, cookingReason } = validation.data

    // 4. Check for duplicate email
    const supabase = getSupabase()
    const { data: existing } = await supabase
      .from('waitlist')
      .select('id')
      .eq('email', email)
      .single()

    if (existing) {
      return NextResponse.json({ message: "you're already on the list!" }, { status: 200 })
    }

    // 5. Insert into Supabase
    const { error: insertError } = await supabase
      .from('waitlist')
      .insert({ email, name, age, occupation, cooking_reason: cookingReason })

    if (insertError) {
      console.error('Supabase insert error:', insertError)
      return NextResponse.json(
        { error: 'Something went wrong. Please try again.' },
        { status: 500 }
      )
    }

    // 6. Send confirmation email via Resend
    // RESEND_API_KEY is server-only (no NEXT_PUBLIC_ prefix) — never exposed to client
    const resendKey = process.env.RESEND_API_KEY
    if (resendKey) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Gourmet AI <matthew@gourmetai.run>',
            to: email,
            subject: "welcome to the Gourmet AI waitlist!",
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 520px; margin: 0 auto; padding: 48px 24px; background: #ffffff;">

                <!-- Founder photo -->
                <div style="text-align: center; margin-bottom: 32px;">
                  <img
                    src="https://gourmetai.run/matthew.jpg"
                    alt="Matthew Park"
                    width="80"
                    height="80"
                    style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid #F0F4E8;"
                  />
                </div>

                <!-- Greeting -->
                <p style="font-size: 15px; line-height: 1.7; color: #444444; margin: 0 0 20px 0;">
                  Hi${name ? ` ${name}` : ''},
                </p>

                <p style="font-size: 15px; line-height: 1.7; color: #444444; margin: 0 0 20px 0;">
                  my name is Matthew Park, and thanks for joining the waitlist!
                </p>

                <p style="font-size: 15px; line-height: 1.7; color: #444444; margin: 0 0 20px 0;">
                  I'm building something that genuinely helps people with cooking ORGANICALLY, especially when it comes to lean bulking, or cutting. The idea is simple: snap a photo of your fridge or the meals you already have in mind, and Gourmet AI automatically generates the ingredients list and clear, step-by-step directions for how to cook it!
                </p>

                <p style="font-size: 15px; line-height: 1.7; color: #444444; margin: 0 0 20px 0;">
                  I know this is something I've been wanting ever since I was younger — so it's absolutely amazing that I'm getting to build this for people out in the world. I'm genuinely excited about the work going into this, and I'm super excited to launch the first version very, very soon...
                </p>

                <p style="font-size: 15px; line-height: 1.7; color: #444444; margin: 0 0 32px 0;">
                  I'll reach out personally when early access is ready! Stay tuned, cause this is gonna affect people's lives for SURE.
                </p>

                <!-- Divider -->
                <div style="border-top: 1px solid #EEEEEE; margin-bottom: 24px;"></div>

                <p style="font-size: 14px; color: #999999; margin: 0;">
                  — founder of Gourmet AI,<br/>Matthew Park
                </p>
              </div>
            `,
          }),
        })
      } catch (emailError) {
        // Email failure doesn't block signup — just log it
        console.error('Resend email error:', emailError)
      }
    }

    return NextResponse.json(
      { message: "you're in! check your email." },
      { status: 201 }
    )
  } catch (err) {
    // Generic catch — never expose internal error details to client
    console.error('Waitlist API error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
