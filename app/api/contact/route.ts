import { NextRequest, NextResponse } from 'next/server'
import * as z from 'zod'

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().optional(),
  projectType: z.enum(['web', 'design', 'branding', 'motion', 'other']),
  budget: z.enum(['under-10k', '10k-25k', '25k-50k', '50k-100k', 'over-100k', 'discuss']),
  timeline: z.enum(['asap', '1-3-months', '3-6-months', '6-12-months', 'flexible']),
  message: z.string().min(10).max(2000),
  newsletter: z.boolean().default(false),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the request body
    const validatedData = contactSchema.parse(body)

    // Here you would typically:
    // 1. Send email using a service like SendGrid, Mailgun, or Resend
    // 2. Save to database
    // 3. Send confirmation email to user
    // 4. Log the inquiry for your team

    // For now, we'll simulate email sending
    console.log('New contact form submission:', validatedData)

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // In a real application, you would send the email here
    // Example with a service like Resend:
    /*
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'ClikXo <hello@clikxo.com>',
      to: ['team@clikxo.com'],
      subject: `New Project Inquiry from ${validatedData.name}`,
      html: generateEmailTemplate(validatedData),
    })
    */

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: 'Invalid form data', errors: error.issues },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Helper function for email template (would be used with email service)
/*
function generateEmailTemplate(data: z.infer<typeof contactSchema>) {
  return `
    <h2>New Project Inquiry</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ''}
    <p><strong>Project Type:</strong> ${data.projectType}</p>
    <p><strong>Budget:</strong> ${data.budget}</p>
    <p><strong>Timeline:</strong> ${data.timeline}</p>
    <p><strong>Newsletter:</strong> ${data.newsletter ? 'Yes' : 'No'}</p>
    <h3>Message:</h3>
    <p>${data.message.replace(/\n/g, '<br>')}</p>
  `
}
*/
