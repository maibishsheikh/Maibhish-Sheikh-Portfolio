import { profile } from '../data/profile';

interface Draft { subject?: string; body?: string }

const qs = ({ subject, body }: Draft) => {
  const parts: string[] = [];
  if (subject) parts.push(`su=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return parts;
};

/** Gmail web compose window addressed to you (works on desktop and opens the Gmail app on most phones). */
export function gmailUrl(draft: Draft = {}): string {
  const params = ['view=cm', 'fs=1', `to=${encodeURIComponent(profile.email)}`, ...qs(draft)];
  return `https://mail.google.com/mail/?${params.join('&')}`;
}

/** Fallback for visitors who use Outlook, Apple Mail or any other default mail app. */
export function mailtoUrl(draft: Draft = {}): string {
  const parts = qs(draft).map((p) => p.replace(/^su=/, 'subject='));
  return `mailto:${profile.email}${parts.length ? `?${parts.join('&')}` : ''}`;
}

/** Opens Gmail in a new tab; if the browser blocks the popup, navigates in the current tab instead. */
export function openGmail(draft: Draft = {}) {
  const url = gmailUrl(draft);
  const w = window.open(url, '_blank');
  if (w) w.opener = null;
  else window.location.href = url;
}
