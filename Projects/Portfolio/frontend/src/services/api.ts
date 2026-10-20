import type { ContactInput, ContactResponse } from '../types/contact';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

/** No success state is shown until the API confirms the message was saved. */
export async function sendContact(input: ContactInput): Promise<ContactResponse> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error('Could not reach the contact service. Please try again shortly or contact me on LinkedIn.');
  }
  if (!response.ok) {
    if (response.status === 429) throw new Error('Too many messages. Please wait 15 minutes before trying again.');
    if (response.status === 422) throw new Error('Please check your details. Use a valid email and a message between 20 and 5,000 characters.');
    throw new Error('Your message could not be saved. Please try again shortly or contact me on LinkedIn.');
  }
  return response.json() as Promise<ContactResponse>;
}
