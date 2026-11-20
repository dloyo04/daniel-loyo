import { z } from "zod";
import type { Locale } from "../../domain/locale";

/**
 * Messages the contact form shows to the visitor: validation errors and the
 * server action's outcome. Shared by the client form and the server action,
 * so both validate with the same rules and words.
 */
const es = {
  invalidEmail: "Por favor, introduce un email válido.",
  messageTooShort: "El mensaje debe tener al menos 10 caracteres.",
  fixErrors: "Por favor, corrige los errores del formulario.",
  sent: "¡Gracias! Tu mensaje ha sido enviado.",
  notConfigured: "El servidor no está configurado para recibir correos.",
  sendFailed: "Hubo un problema al enviar el correo. Por favor, intenta de nuevo.",
};

export type ContactFormMessages = typeof es;

const en: ContactFormMessages = {
  invalidEmail: "Please enter a valid email.",
  messageTooShort: "The message must be at least 10 characters long.",
  fixErrors: "Please fix the errors in the form.",
  sent: "Thank you! Your message has been sent.",
  notConfigured: "The server is not set up to receive emails.",
  sendFailed: "There was a problem sending the email. Please try again.",
};

export const contactFormMessages: Record<Locale, ContactFormMessages> = { es, en };

export const MESSAGE_MIN_LENGTH = 10;

export const createContactSchema = (locale: Locale) => {
  const messages = contactFormMessages[locale];
  return z.object({
    email: z.email({ message: messages.invalidEmail }),
    message: z.string().min(MESSAGE_MIN_LENGTH, { message: messages.messageTooShort }),
  });
};

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
