// ContactForm — client-side contact form with validation.
// Fields: Full Name, Company, Email, Phone, Message.
// Shows a success state after a valid submission.
// In production, wire the handleSubmit function to a backend API or email service.
"use client";

import { useState } from "react";

// Shape of the form data object
interface FormData {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

// Shape of the validation errors object — all fields are optional
type FormErrors = Partial<Record<keyof FormData, string>>;

// Reusable input field wrapper with label, input/textarea, and error message
function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#1A1A2E] mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

// Shared className for text inputs — swaps border color when there is an error
const inputClass = (hasError: boolean) =>
  `w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#2D7DD2] transition-colors ${
    hasError ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"
  }`;

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Validate all fields; returns true if there are no errors
  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.company.trim()) next.company = "Company name is required.";
    if (!form.email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Please include a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // Update a single form field and clear its error
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // TODO: Send form data to backend/email service (e.g. Resend, SendGrid, Formspree)
      setSubmitted(true);
    }
  };

  // Success state shown after valid submission
  if (submitted) {
    return (
      <div className="text-center py-16 px-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#1E3A5F] mb-2">Request Received</h3>
        <p className="text-gray-600">
          Thank you for reaching out. A member of our team will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">

      {/* Full Name */}
      <Field id="fullName" label="Full Name" required error={errors.fullName}>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="John Smith"
          className={inputClass(!!errors.fullName)}
          autoComplete="name"
        />
      </Field>

      {/* Company */}
      <Field id="company" label="Company" required error={errors.company}>
        <input
          type="text"
          id="company"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Your Company Name"
          className={inputClass(!!errors.company)}
          autoComplete="organization"
        />
      </Field>

      {/* Email */}
      <Field id="email" label="Email Address" required error={errors.email}>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@company.com"
          className={inputClass(!!errors.email)}
          autoComplete="email"
        />
      </Field>

      {/* Phone — optional */}
      <Field id="phone" label="Phone Number">
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="(787) 000-0000"
          className={inputClass(false)}
          autoComplete="tel"
        />
      </Field>

      {/* Message */}
      <Field id="message" label="Message" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder="Describe your calibration needs or ask us about our services…"
          className={`${inputClass(!!errors.message)} resize-none`}
        />
      </Field>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-[#1E3A5F] text-white py-4 rounded-lg font-semibold text-base hover:bg-[#2D7DD2] transition-colors duration-200"
      >
        Request a Quote
      </button>
    </form>
  );
}
