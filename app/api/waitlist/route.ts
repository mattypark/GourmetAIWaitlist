import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const supabase = getSupabase()
    const { email, name, age, occupation, cookingReason } = await request.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const normalizedEmail = email.toLowerCase().trim()

    // Check if email already exists
    const { data: existing } = await supabase
      .from('waitlist')
      .select('id')
      .eq('email', normalizedEmail)
      .single()

    if (existing) {
      return NextResponse.json(
        { message: "you're already on the list!" },
        { status: 200 }
      )
    }

    // Insert into waitlist
    const { error: insertError } = await supabase
      .from('waitlist')
      .insert({ email: normalizedEmail, name, age, occupation, cooking_reason: cookingReason })

    if (insertError) {
      console.error('Supabase insert error:', insertError)
      return NextResponse.json(
        { error: 'Something went wrong. Please try again.' },
        { status: 500 }
      )
    }

    // Send confirmation email via Resend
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
            to: normalizedEmail,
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
        // Don't fail the request if email fails — the signup still counts
        console.error('Resend email error:', emailError)
      }
    }

    return NextResponse.json(
      { message: "you're in! check your email." },
      { status: 201 }
    )
  } catch (err) {
    console.error('Waitlist API error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
