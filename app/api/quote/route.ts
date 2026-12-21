// POST /api/quote — validates a quote request and hands it to the Google Apps Script
// in apps-script/quote-form.gs, which saves it and emails the team.
// Success is only returned once the script confirms the request was saved.
import { validateQuote, type QuoteRequest } from "@/lib/quote";

export const maxDuration = 30;

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const quote: QuoteRequest = {
    fullName: text(body.fullName),
    company: text(body.company),
    email: text(body.email),
    phone: text(body.phone),
    message: text(body.message),
  };
  const errors = validateQuote(quote);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "invalid", errors }, { status: 400 });
  }

  const endpoint = process.env.QUOTE_ENDPOINT;
  if (!endpoint) {
    console.error("QUOTE_ENDPOINT is not set; the quote request was not delivered");
    return Response.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      // The trap field is hidden from people; a filled one is flagged by the script, never dropped
      body: new URLSearchParams({ ...quote, trap: text(body.trap) }),
      signal: AbortSignal.timeout(25_000),
    });
    const result = (await response.json()) as { ok?: boolean; error?: string };
    if (result.ok === true) return Response.json({ ok: true });
    console.error("Quote script rejected the request:", result.error);
    const limited = result.error === "rate_limited";
    return Response.json(
      { ok: false, error: limited ? "rate_limited" : "unavailable" },
      { status: limited ? 429 : 502 }
    );
  } catch (error) {
    console.error("Quote script could not be reached:", error);
    return Response.json({ ok: false, error: "unavailable" }, { status: 502 });
  }
}
