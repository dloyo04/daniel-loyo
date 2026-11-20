import { Resend } from 'resend';

let client: Resend | undefined;

/**
 * Lazily creates the Resend client on first send, so a missing API key only
 * fails when an email is actually sent, never at module load.
 */
export const getResendClient = (): Resend => {
  if (!client) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error('Missing environment variable');
    }
    client = new Resend(apiKey);
  }
  return client;
};
