// ContactForm — client-side contact form with validation.
// Fields: Full Name, Company, Email, Phone, Message.
// Sends to /api/quote and shows the success state only once the request is saved.
"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import styles from "@/app/inner.module.css";
import type { Content } from "@/content/en";
import { QUOTE_LIMITS, validateQuote, type QuoteErrors, type QuoteRequest } from "@/lib/quote";

// Reusable input field wrapper with label, input/textarea, and error message
function Field({
  id,
  label,
  optional,
  wide,
  error,
  children,
}: {
  id: string;
  label: string;
  /** Note shown beside the label when the field can be left empty */
  optional?: string;
  wide?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? styles.wide : undefined}>
      <label htmlFor={id}>
        {label}
        {optional && <span> {optional}</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
    </div>
  );
}

export default function ContactForm({ t }: { t: Content["form"] }) {
  const [form, setForm] = useState<QuoteRequest>({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState<"unavailable" | "rate_limited" | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // The form disappears on success, so move focus to the confirmation
  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  // Update a single form field and clear its error
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof QuoteRequest]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const errorText = (field: keyof QuoteRequest) => {
    const code = errors[field];
    if (!code) return undefined;
    if (code === "email") return t.errors.invalidEmail;
    if (code === "long") return t.errors.tooLong.replace("{max}", String(QUOTE_LIMITS[field]));
    return t.errors[field];
  };

  const showErrors = (next: QuoteErrors) => {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setFailure(null);
    const next = validateQuote(form);
    showErrors(next);
    if (Object.keys(next).length > 0) return;

    const trap = new FormData(e.currentTarget).get("hp_check");
    setStatus("sending");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, trap }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: QuoteErrors;
      };
      if (response.ok && result.ok) {
        setStatus("sent");
        return;
      }
      setStatus("idle");
      if (result.errors) showErrors(result.errors);
      else setFailure(result.error === "rate_limited" ? "rate_limited" : "unavailable");
    } catch {
      setStatus("idle");
      setFailure("unavailable");
    }
  };

  // Success state shown once the server confirms the request was saved
  if (status === "sent") {
    return (
      <div className={styles.sent}>
        <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="m7.5 12.5 3 3 6-6.5" />
        </svg>
        <h3
          ref={successRef}
          tabIndex={-1}
        >
          {t.sentTitle}
        </h3>
        <p>
          {t.sentBody}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={styles.form}>
      {/* Spam trap: display:none keeps people and browser autofill out of it */}
      <input type="text" name="hp_check" tabIndex={-1} autoComplete="off" className="hidden" />

      {/* Full Name */}
      <Field id="fullName" label={t.fullName} error={errorText("fullName")}>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder={t.fullNameExample}
          className={styles.input}
          required
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          autoComplete="name"
        />
      </Field>

      {/* Company */}
      <Field id="company" label={t.company} error={errorText("company")}>
        <input
          type="text"
          id="company"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder={t.companyExample}
          className={styles.input}
          required
          aria-invalid={!!errors.company}
          aria-describedby={errors.company ? "company-error" : undefined}
          autoComplete="organization"
        />
      </Field>

      {/* Email */}
      <Field id="email" label={t.email} error={errorText("email")}>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder={t.emailExample}
          className={styles.input}
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          autoComplete="email"
        />
      </Field>

      {/* Phone — optional */}
      <Field id="phone" label={t.phone} optional={t.optional} error={errorText("phone")}>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="(787) 000-0000"
          className={styles.input}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          autoComplete="tel"
        />
      </Field>

      {/* Message */}
      <Field id="message" label={t.message} wide error={errorText("message")}>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder={t.messageExample}
          className={styles.input}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>

      {/* Delivery failure: keeps what was typed and offers a direct way to reach the team */}
      {failure && (
        <div role="alert" className={`${styles.wide} ${styles.failure}`}>
          {failure === "rate_limited" ? t.rateLimited : t.unavailable}{" "}
          <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          {` ${t.or} `}
          <a href={SITE.emailHref}>{SITE.email}</a>.
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className={styles.submit}
      >
        {status === "sending" ? t.sending : t.submit}
      </button>
    </form>
  );
}
