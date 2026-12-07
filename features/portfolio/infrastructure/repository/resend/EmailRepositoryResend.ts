import type { Resend } from 'resend';
import { getResendClient } from '../../singleton/resend';
import { ContactEmailTemplate } from '../../template';

const emailTo = process.env.CONTACT_EMAIL_TO;

/**
 * Why an email could not be delivered. The message stays for the server logs;
 * the action maps `reason` to the visitor's language.
 */
export class EmailDeliveryError extends Error {
  constructor(
    readonly reason: 'not_configured' | 'send_failed',
    message: string,
  ) {
    super(message);
    this.name = 'EmailDeliveryError';
  }
}

interface SendEmailParams {
  email: string;
  message: string;
}

export const sendContactEmail = async ({ email, message }: SendEmailParams) => {
  if (!emailTo) {
    console.error('La variable de entorno no está definida.');
    throw new EmailDeliveryError('not_configured', 'El servidor no está configurado para recibir correos.');
  }

  // Created on first send: a missing API key surfaces as the same
  // configuration error instead of crashing the module at load time.
  let resend: Resend;
  try {
    resend = getResendClient();
  } catch (e) {
    console.error('Error de configuración de Resend:', (e as Error).message);
    throw new EmailDeliveryError('not_configured', 'El servidor no está configurado para recibir correos.');
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [emailTo],
      subject: 'Nuevo Mensaje desde tu Portafolio',
      react: ContactEmailTemplate({ senderEmail: email, message }),
    });

    if (error) {
      throw new Error(error.message);
    }

    return { success: true, data };
  } catch (e) {
    const error = e as Error;
    console.error('Error al enviar el correo:', error);
    throw new EmailDeliveryError('send_failed', 'Hubo un problema al enviar el correo. Por favor, intenta de nuevo.');
  }
};