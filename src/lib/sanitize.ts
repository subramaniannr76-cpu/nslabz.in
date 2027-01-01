/**
 * Client-side input sanitization helpers to defend against XSS,
 * unsafe URL schemes, control character injection, and oversized payloads.
 */

export function sanitizeText(raw: string, maxLength = 1000): string {
  return raw
    // Strip ASCII control characters except newline/tab
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    // Strip HTML angle-bracket tags
    .replace(/<[^>]*>/g, '')
    // Collapse excessive leading/trailing whitespace
    .trim()
    .slice(0, maxLength);
}

export function sanitizeSingleLine(raw: string, maxLength = 160): string {
  return sanitizeText(raw, maxLength)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function sanitizeEmail(raw: string): string {
  const cleaned = sanitizeSingleLine(raw, 160).toLowerCase();
  if (!cleaned) return '';
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(cleaned) ? cleaned : '';
}

export function sanitizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'https://nslabz.in/#apps';

  // Allow safe internal hash/relative routes
  if (trimmed.startsWith('#') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
    return trimmed.slice(0, 500);
  }

  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString().slice(0, 500);
    }
    return 'https://nslabz.in/#apps';
  } catch {
    return 'https://nslabz.in/#apps';
  }
}

export function isValidFeedbackInput(input: {
  authorName: string;
  authorEmail?: string;
  message: string;
}): boolean {
  const name = sanitizeSingleLine(input.authorName, 80);
  const message = sanitizeText(input.message, 1000);
  const rawEmail = (input.authorEmail ?? '').trim();

  if (name.length < 2 || name.length > 80) return false;
  if (message.length < 10 || message.length > 1000) return false;
  if (rawEmail.length > 0 && !sanitizeEmail(rawEmail)) return false;
  return true;
}
