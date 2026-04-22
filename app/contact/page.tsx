// Contact page — contact form alongside company contact details
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import AnimateOnScroll from "@/components/AnimateOnScroll";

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

                  {/* Phone */}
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
                      <a
                        href="tel:+17874865328"
                        className="text-base text-[#2D7DD2] font-medium hover:text-[#1E3A5F] transition-colors"
                      >
                        (787) 486-5328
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
                      <p className="text-sm font-semibold text-[#1E3A5F] mb-1">Location</p>
                      <p className="text-base text-gray-600">Puerto Rico</p>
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
                        Pharmaceutical Manufacturing, Industrial Manufacturing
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
                      href="tel:+17874865328"
                      className="text-[#2D7DD2] font-medium hover:underline"
                    >
                      (787) 486-5328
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
