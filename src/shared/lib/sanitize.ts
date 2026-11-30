/**
 * Input Sanitization and Validation Utilities
 * Defends against XSS, injection, buffer overflows, and malformed inputs across API routes and Server Actions.
 */

/**
 * Strips HTML tags and script elements, trims whitespace, and limits length.
 */
export function sanitizeText(input: unknown, maxLength: number = 200): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, '') // Strip HTML tags
    .replace(/[<>'"&]/g, (char) => {
      // Escape critical HTML entities
      switch (char) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case "'": return '&#39;';
        case '"': return '&quot;';
        case '&': return '&amp;';
        default: return char;
      }
    })
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates and normalizes email addresses.
 */
export function sanitizeEmail(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim().toLowerCase();
  if (trimmed.length > 254) return null;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(trimmed) ? trimmed : null;
}

/**
 * Validates and normalizes phone numbers (E.164-compatible characters only).
 */
export function sanitizePhone(input: unknown): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[^0-9+\s()-]/g, '').trim().slice(0, 20);
}

/**
 * Strictly validates safe alphanumeric identifiers, slugs, and keys (prevents GROQ/SQL/Path injection).
 */
export function sanitizeIdentifier(input: unknown, maxLength: number = 64): string | null {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (trimmed.length === 0 || trimmed.length > maxLength) return null;
  if (!/^[a-zA-Z0-9_-]+$/.test(trimmed)) return null;
  return trimmed;
}

/**
 * Safely parses and bounds numeric values.
 */
export function sanitizeNumber(input: unknown, min: number = 0, max: number = Number.MAX_SAFE_INTEGER, fallback: number = 0): number {
  const num = typeof input === 'number' ? input : parseFloat(String(input));
  if (!Number.isFinite(num) || isNaN(num)) return fallback;
  return Math.min(Math.max(num, min), max);
}
