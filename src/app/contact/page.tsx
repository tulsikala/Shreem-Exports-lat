"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"

const formSubmitAction = "https://formsubmit.co/sudheeshk234@gmail.com"

const fieldLabel = "mb-1.5 block text-[13px] text-ink-soft"
const fieldClass =
  "h-11 w-full border border-line bg-transparent px-3 text-base text-ink placeholder:text-ink-soft/60 focus-visible:border-accent md:text-[15px]"

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false)
  const nextUrlRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (nextUrlRef.current) {
      nextUrlRef.current.value = `${window.location.origin}/thank-you?source=message`
    }
  }, [])

  return (
    <>
      <PageBreadcrumb />
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-10 lg:px-12">
        <header className="max-w-[720px]">
          <h1 className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
            Contact.
          </h1>
          <p className="mt-6 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
            Write to the export desk with a question, or use the quote form for a
            priced enquiry. We reply within 24 hours on working days.
          </p>
        </header>

        <div className="mt-14 grid gap-14 border-t border-line pt-10 lg:grid-cols-12 lg:gap-6">
          <section className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ink">
              Send a message.
            </h2>
            <form
              className="mt-8 max-w-[680px] space-y-5"
              action={formSubmitAction}
              method="POST"
              onSubmit={() => setSubmitting(true)}
            >
              <input ref={nextUrlRef} type="hidden" name="_next" defaultValue="/thank-you?source=message" />
              <input type="hidden" name="_subject" value="New Message - Shreem Exports" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={fieldLabel}>
                    Full name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={fieldLabel}>
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className={fieldLabel}>Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  placeholder="How can we help?"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className={fieldLabel}>
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell us what you need..."
                  className={fieldClass + " h-auto py-2.5"}
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 items-center justify-center bg-accent px-7 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-accent-deep active:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Sending…" : "Send the message"}
                </button>
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  For pricing, use the{" "}
                  <Link href="/request-quote" className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                    quote form
                  </Link>.
                </p>
              </div>
            </form>
          </section>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ink">
              The export desk.
            </h2>
            <dl className="mt-8 border-t border-line text-[15px]">
              <div className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-ink-soft">Address</dt>
                <dd className="text-ink">
                  6-10-62, Vinayak Nagar, HAL,
                  <br />
                  Hyderabad, Telangana 500042
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-ink-soft">Email</dt>
                <dd>
                  <a
                    href="mailto:business@globaltradeshreemexports.com"
                    className="break-all text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    business@globaltradeshreemexports.com
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-ink-soft">Phone</dt>
                <dd className="flex flex-col items-start text-ink">
                  <a href="tel:+919010710914" className="inline-flex min-h-11 items-center hover:text-accent md:min-h-6">
                    +91 90107 10914
                  </a>
                  <a href="tel:+919494662503" className="inline-flex min-h-11 items-center hover:text-accent md:min-h-6">
                    +91 94946 62503
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-ink-soft">Hours</dt>
                <dd className="text-ink">Mon–Sat, 9am–6pm IST</dd>
              </div>
            </dl>

            <div className="mt-8 border border-line p-2">
              <iframe
                className="h-64 w-full grayscale"
                title="Shreem Exports location"
                loading="lazy"
                src="https://maps.google.com/maps?q=6-10-62%2C%20Vinayak%20Nagar%2C%20HAL%2C%20Hyderabad%2C%20Telangana%20500042&z=17&output=embed"
              />
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
