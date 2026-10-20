import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Navbar } from '../components/Navbar';
import { About } from '../sections/About';
import { Framework } from '../sections/Framework';
import { portfolio } from '../data/portfolio';

describe('Navigation and content', () => {
  it('persists theme and expands mobile navigation', async () => {
    localStorage.clear();
    render(<Navbar />);
    await userEvent.click(screen.getByRole('button', { name: /Switch to light/ }));
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
    const menu = screen.getByRole('button', { name: 'Open menu' });
    await userEvent.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(screen.getByRole('link', { name: 'About' }));
    expect(menu).toHaveAttribute('aria-expanded', 'false');
  });
  it('shows only configured contact details', () => {
    const { rerender } = render(<About />);
    expect(document.querySelector('a[href^="tel:"]')).toBeNull();
    portfolio.contact.phoneNumbers.push({ label: 'Work', number: '+91 00000 00000' });
    try {
      rerender(<About />);
      expect(screen.getByText('Work: +91 00000 00000')).toHaveAttribute('href', 'tel:+910000000000');
    } finally { portfolio.contact.phoneNumbers.pop(); }
  });
  it('explains the selected framework component', async () => {
    render(<Framework />);
    await userEvent.click(screen.getByRole('button', { name: /Page objects/ }));
    expect(screen.getByText(/separates page interactions from test intent/)).toBeVisible();
  });
});
