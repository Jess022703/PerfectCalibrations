// Quote request rules shared by the contact form (browser) and /api/quote (server).

export interface QuoteRequest {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

// Codes, not sentences: the form words them in the visitor's language
export type QuoteError = "required" | "email" | "long";
export type QuoteErrors = Partial<Record<keyof QuoteRequest, QuoteError>>;

export const QUOTE_LIMITS: Record<keyof QuoteRequest, number> = {
  fullName: 120,
  company: 160,
  email: 200,
  phone: 40,
  message: 5000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateQuote(quote: QuoteRequest): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!quote.fullName.trim()) errors.fullName = "required";
  if (!quote.company.trim()) errors.company = "required";
  if (!quote.email.trim()) {
    errors.email = "required";
  } else if (!EMAIL_PATTERN.test(quote.email.trim())) {
    errors.email = "email";
  }
  if (!quote.message.trim()) errors.message = "required";

  for (const field of Object.keys(QUOTE_LIMITS) as (keyof QuoteRequest)[]) {
    if (!errors[field] && quote[field].length > QUOTE_LIMITS[field]) {
      errors[field] = "long";
    }
  }
  return errors;
}
