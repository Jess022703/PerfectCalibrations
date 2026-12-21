// Contact page — contact form alongside company contact details
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Quotes | Perfect Calibrations Inc.",
  description:
    "Request a quote for instrument calibration or equipment qualification. Call (787) 486-3112 or send us a message from Vega Alta, Puerto Rico.",
};

export default function ContactPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <Hero
        variant="light"
        headline="Contact Us"
        subheadline="Have a calibration need, a qualification project, or a compliance question? Reach out — we will respond promptly."
      />

      {/* ── Contact section: form + info panel ── */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* ── Contact form (left) ── */}
            <AnimateOnScroll>
              <h2 id="contact-heading" className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-600 text-sm mb-8">
                Fill out the form below and a member of our team will contact you shortly.
                Fields marked with <span className="text-red-500">*</span> are required.
              </p>

              {/* Client component — handles form state and validation */}
              <ContactForm />
            </AnimateOnScroll>

            {/* ── Contact info panel (right) ── */}
            <AnimateOnScroll delay={0.15}>
              <div className="lg:pt-14">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-8">
                  Contact Information
                </h2>

                <div className="space-y-8">

                  {/* Phones */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-lg bg-[#F0F4F8] flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-[#2D7DD2]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1E3A5F] mb-1">Phone</p>
                      <p className="text-base">
                        <a
                          href={SITE.phoneHref}
                          className="text-[#2D7DD2] font-medium hover:text-[#1E3A5F] transition-colors"
                        >
                          Cell: {SITE.phoneDisplay}
                        </a>
                      </p>
                      <p className="text-base">
                        <a
                          href={SITE.officeHref}
                          className="text-[#2D7DD2] font-medium hover:text-[#1E3A5F] transition-colors"
                        >
                          Office: {SITE.officeDisplay}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-lg bg-[#F0F4F8] flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-[#2D7DD2]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1E3A5F] mb-1">Email</p>
                      <a
                        href={SITE.emailHref}
                        className="text-base text-[#2D7DD2] font-medium hover:text-[#1E3A5F] transition-colors"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-lg bg-[#F0F4F8] flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-[#2D7DD2]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1E3A5F] mb-1">Address</p>
                      <p className="text-base text-gray-600">
                        {SITE.addressLine1}
                        <br />
                        {SITE.addressLine2}
                      </p>
                    </div>
                  </div>

                  {/* Industries served */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-lg bg-[#F0F4F8] flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-[#2D7DD2]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1E3A5F] mb-1">Industries Served</p>
                      <p className="text-base text-gray-600">
                        {SITE.industries}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Note */}
                <div className="mt-12 p-6 bg-[#F0F4F8] rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-semibold text-[#1E3A5F]">Response time:</span> We aim to
                    respond to all inquiries within one business day. For urgent calibration or
                    compliance needs, call us directly at{" "}
                    <a
                      href={SITE.phoneHref}
                      className="text-[#2D7DD2] font-medium hover:underline"
                    >
                      {SITE.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
