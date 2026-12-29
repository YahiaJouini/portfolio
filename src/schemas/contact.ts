import { ContactPage } from "@/messages/types"
import { Locale } from "@/types"
import z from "zod"

export const contactSchema = (values?: ContactPage[Locale]["form"]) => {
   return z.object({
      name: z
         .string()
         .trim()
         .min(1, values?.name.errorMessage ?? "Name is required")
         .max(100),
      email: z.email(values?.email.errorMessage ?? "Invalid email").max(254),
      message: z
         .string()
         .trim()
         .min(10, values?.message.errorMessage ?? "Message is too short")
         .max(5000),
      // hidden spam trap, real visitors leave it empty
      extraNote: z.string().max(5000).optional(),
   })
}

export type ContactSchema = z.infer<ReturnType<typeof contactSchema>>
