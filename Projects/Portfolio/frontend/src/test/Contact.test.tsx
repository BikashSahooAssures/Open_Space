import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Contact } from '../sections/Contact';
import { sendContact } from '../services/api';
vi.mock('../services/api', () => ({ sendContact: vi.fn() }));

async function fillForm() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/Your name/), 'Test Recruiter');
  await user.type(screen.getByLabelText(/Email address/), 'recruiter@example.com');
  await user.type(screen.getByLabelText(/What’s on your mind/), 'QA opportunity');
  await user.type(screen.getByLabelText(/Your message/), 'We would like to discuss an automation engineering role.');
  return user;
}

describe('Contact form', () => {
  it('validates before calling the API and focuses the first invalid field', async () => {
    vi.mocked(sendContact).mockClear();
    render(<Contact />);
    await userEvent.click(screen.getByRole('button', { name: /Send message/ }));
    expect(screen.getByText('Please enter at least 2 characters.')).toBeVisible();
    expect(screen.getByLabelText(/Your name/)).toHaveFocus();
    expect(sendContact).not.toHaveBeenCalled();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });
  it('waits for persistence before showing success and clears the form', async () => {
    let resolve!: (value: { message: string }) => void;
    vi.mocked(sendContact).mockImplementation(() => new Promise(done => { resolve = done; }));
    render(<Contact />);
    const user = await fillForm();
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    expect(screen.getByRole('button', { name: /Sending/ })).toBeDisabled();
    resolve({ message: 'Your message has been saved.' });
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('saved'));
    expect(screen.getByLabelText(/Your name/)).toHaveValue('');
  });
  it('retains user input when the API fails', async () => {
    vi.mocked(sendContact).mockRejectedValue(new Error('Service unavailable.'));
    render(<Contact />);
    const user = await fillForm();
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    expect(await screen.findByText('Service unavailable.')).toBeVisible();
    expect(screen.getByLabelText(/Your name/)).toHaveValue('Test Recruiter');
  });
});
