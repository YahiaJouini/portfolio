import { contactSchema } from "@/schemas/contact"
import { escapeHtml } from "@/utils/escape-html"
import { isRateLimited } from "@/utils/rate-limit"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const MAX_BODY_LENGTH = 50_000

const errorResponse = (error: string, status: number) =>
   Response.json({ error }, { status })

export async function POST(req: Request) {
   // set by nginx, visitors can't override it
   const ip = req.headers.get("x-real-ip") ?? "unknown"
   if (isRateLimited(ip)) return errorResponse("rate_limited", 429)

   let body: unknown
   try {
      const text = await req.text()
      if (text.length > MAX_BODY_LENGTH) {
         return errorResponse("invalid_input", 413)
      }
      body = JSON.parse(text)
   } catch {
      return errorResponse("invalid_input", 400)
   }

   const parsed = contactSchema().safeParse(body)
   if (!parsed.success) return errorResponse("invalid_input", 400)

   const { name, email, message, extraNote } = parsed.data

   // hidden field, only bots fill it: pretend it worked
   if (extraNote) return Response.json({ success: true })

   try {
      const { error } = await resend.emails.send({
         from: "Portfolio Contact <contact@yahiajouini.me>",
         to: "jouiniyahya117@gmail.com",
         replyTo: email,
         subject: `New message from ${name.replace(/\s+/g, " ")}`,
         html: `
            <h2>New Message from Portfolio</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
      `,
      })
      if (error) throw new Error(`${error.name}: ${error.message}`)

      return Response.json({ success: true })
   } catch (err) {
      console.error("contact email failed:", err)
      return errorResponse("send_failed", 502)
   }
}
