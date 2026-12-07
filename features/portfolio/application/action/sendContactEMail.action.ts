"use server";

import { toLocale } from "../../domain/locale";
import { EmailDeliveryError, sendContactEmail } from "../../infrastructure/repository/resend/EmailRepositoryResend";
import { contactFormMessages, createContactSchema } from "./contactForm.schema";

export interface FormState {
  status: 'idle' | 'success' | 'error';
  message: string;
  errors?: {
    email?: string[];
    message?: string[];
  };
}

export const sendContactFormAction = async (
  prevState: FormState,
  formData: FormData,
): Promise<FormState> => {
  // The form posts the page language, so every message comes back in it.
  const locale = toLocale(formData.get('locale'));
  const messages = contactFormMessages[locale];
  const validatedFields = createContactSchema(locale).safeParse({
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: messages.fixErrors,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  try {
    await sendContactEmail(validatedFields.data);

    return {
      status: 'success',
      message: messages.sent,
    };
  } catch (e) {
    const reason = e instanceof EmailDeliveryError ? e.reason : 'send_failed';
    return {
      status: 'error',
      message: reason === 'not_configured' ? messages.notConfigured : messages.sendFailed,
    };
  }
};
