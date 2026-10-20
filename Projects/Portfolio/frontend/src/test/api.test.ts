import { afterEach, expect, it, vi } from 'vitest';
import { sendContact } from '../services/api';
const input = { name: 'Recruiter', email: 'recruiter@example.com', subject: 'QA role', message: 'A message of sufficient length.', website: '' };
afterEach(() => vi.unstubAllGlobals());
it('provides a clear rate-limit error', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 429 }));
  await expect(sendContact(input)).rejects.toThrow('15 minutes');
});
it('reports unavailable backend without inventing success', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
  await expect(sendContact(input)).rejects.toThrow('Could not reach');
});
