import { ContactPage } from "@/messages/types"

export const t = {
   en: {
      form: {
         name: {
            title: "Name",
            placeholder: "Enter your name",
            errorMessage: "Name is required",
            type: "text",
         },
         email: {
            title: "Email",
            placeholder: "Enter your email",
            type: "email",
            errorMessage: "Invalid email address",
         },
         message: {
            title: "Message",
            placeholder: "Type your message here...",
            type: "textarea",
            errorMessage: "Message is required",
         },
      },
      submitButton: "Send Message",
      errorMessage: "An error occurred while sending the message.",
      rateLimitMessage: "Too many messages. Please try again in 10 minutes.",
      sendFailedMessage:
         "Your message was not sent. Please try again later or contact me on my socials.",
      successMessage:
         "Thank you for your message! We will get back to you soon.",
      alternative: "Alternatively, you can contact me on my socials",
   },
   fr: {
      form: {
         name: {
            title: "Nom",
            placeholder: "Entrez votre nom",
            errorMessage: "Le nom est requis",
            type: "text",
         },
         email: {
            title: "Adresse e-mail",
            placeholder: "Entrez votre adresse e-mail",
            type: "email",
            errorMessage: "Adresse e-mail invalide",
         },
         message: {
            title: "Message",
            placeholder: "Écrivez votre message ici...",
            type: "textarea",
            errorMessage: "Le message est requis",
         },
      },
      submitButton: "Envoyer le message",
      errorMessage: "Une erreur est survenue lors de l'envoi du message.",
      rateLimitMessage: "Trop de messages. Veuillez réessayer dans 10 minutes.",
      sendFailedMessage:
         "Votre message n'a pas été envoyé. Réessayez plus tard ou contactez-moi via les réseaux sociaux.",
      successMessage:
         "Merci pour votre message ! Je vous répondrai dans les plus brefs délais.",
      alternative: "Vous pouvez aussi me contacter via les réseaux sociaux",
   },
   ar: {
      form: {
         name: {
            title: "الاسم",
            placeholder: "أدخل اسمك",
            errorMessage: "الاسم مطلوب",
            type: "text",
         },
         email: {
            title: "البريد الإلكتروني",
            placeholder: "أدخل بريدك الإلكتروني",
            type: "email",
            errorMessage: "البريد الإلكتروني غير صالح",
         },
         message: {
            title: "الرسالة",
            placeholder: "اكتب رسالتك هنا...",
            type: "textarea",
            errorMessage: "الرسالة مطلوبة",
         },
      },
      submitButton: "إرسال الرسالة",
      errorMessage: "حدث خطأ أثناء إرسال الرسالة.",
      rateLimitMessage:
         "رسائل كثيرة جدًا. يرجى المحاولة مرة أخرى بعد 10 دقائق.",
      sendFailedMessage:
         "لم يتم إرسال رسالتك. حاول مرة أخرى لاحقًا أو تواصل معي عبر مواقع التواصل الاجتماعي.",
      successMessage: "شكرًا على رسالتك! سأرد عليك في أقرب وقت ممكن.",
      alternative: "أو يمكنك التواصل معي عبر مواقع التواصل الاجتماعي",
   },
} satisfies ContactPage
