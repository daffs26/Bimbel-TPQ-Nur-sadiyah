/**
 * Security utilities for input validation and sanitization.
 * Protects against XSS, injection attacks, and ensures data sanity.
 */

/**
 * Escapes HTML characters to prevent XSS (Cross-Site Scripting).
 */
export function sanitizeInput(str: string, maxLength: number = 500): string {
  if (typeof str !== 'string') return '';
  
  // Truncate to prevent buffer/DOS style large string inputs
  let sanitized = str.substring(0, maxLength);
  
  // HTML Escape translation
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    "/": '&#x2F;',
    '`': '&grave;'
  };
  
  const reg = /[&<>"'/`]/g;
  sanitized = sanitized.replace(reg, (match) => map[match]);
  
  // Remove control characters and potential JS execution schemes
  sanitized = sanitized.replace(/javascript:/gi, '');
  sanitized = sanitized.replace(/data:/gi, '');
  
  return sanitized.trim();
}

/**
 * Validates parental and children names.
 * Only allows alphabetical letters, spaces, dots, and hyphens.
 * Length must be between 2 and 50 characters.
 */
export function validateName(name: string): boolean {
  if (!name || name.trim().length < 2 || name.trim().length > 50) {
    return false;
  }
  // Regex: allow letters, spaces, dots, hyphens, and single quotes (apostrophes)
  const nameRegex = /^[a-zA-Z\s.'\-]+$/;
  return nameRegex.test(name);
}

/**
 * Validates Indonesian phone numbers.
 * Allows digits, optional plus prefix, and dashes/spaces (which will be stripped).
 * Length must be between 9 and 15 digits.
 */
export function validatePhone(phone: string): boolean {
  if (!phone) return false;
  
  // Strip non-digit characters to check numerical validity
  const digits = phone.replace(/\D/g, '');
  
  // Indonesian numbers usually range from 9 to 14 digits
  return digits.length >= 9 && digits.length <= 15;
}

/**
 * Validates children's age.
 * Must be a positive integer between 1 and 18.
 */
export function validateAge(age: string | number): boolean {
  const parsed = typeof age === 'number' ? age : parseInt(age, 10);
  if (isNaN(parsed)) return false;
  return parsed >= 1 && parsed <= 18;
}
