export const security = {
  sanitizeInput(input: any): string {
    if (!input) return '';
    return input.replace(/<[^>]*>/g, '').trim();
  },
  generateCSRFToken(): string {
    return Math.random().toString(36).substring(2);
  },
};