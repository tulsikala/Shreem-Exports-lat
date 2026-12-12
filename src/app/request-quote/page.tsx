"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"

const formSubmitAction = "https://formsubmit.co/sudheeshk234@gmail.com"

const productCategories = [
  "Agricultural products exported",
  "Mineral & Natural Resource Exports",
  "Engineering & Machinery Goods",
  "Other Export items",
  "Pharmaceutical & Medical Products",
]

const categoryBySlug: Record<string, string> = {
  "agricultural-products-exported": productCategories[0],
  minerals: productCategories[1],
  "engineering-machinary-goods": productCategories[2],
  "other-export-items": productCategories[3],
  "pharmaceutical-medical-products": productCategories[4],
}

const nextSteps = [
  {
    title: "We read the spec",
    body: "Product, quantity, packing and destination port.",
  },
  {
    title: "We quote",
    body: "A price and lead time, buying from growers and manufacturers we work with directly.",
  },
  {
    title: "You confirm",
    body: "The lot is checked at sourcing, at packing and again before dispatch.",
  },
]

const fieldLabel = "mb-1.5 block text-[13px] text-ink-soft"
const fieldClass =
  "h-11 w-full border border-line bg-transparent px-3 text-base text-ink placeholder:text-ink-soft/60 focus-visible:border-accent md:text-[15px]"

export default function RequestQuotePage() {
  const [submitting, setSubmitting] = useState(false)
  const nextUrlRef = useRef<HTMLInputElement>(null)
  const categoryRef = useRef<HTMLSelectElement>(null)
  const detailsRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (nextUrlRef.current) {
      nextUrlRef.current.value = `${window.location.origin}/thank-you?source=quote`
    }
    const params = new URLSearchParams(window.location.search)
    const slug = params.get("category") ?? ""
    const product = params.get("product") ?? ""
    if (slug && categoryBySlug[slug] && categoryRef.current) {
      categoryRef.current.value = categoryBySlug[slug]
    }
    if (product && detailsRef.current) {
      detailsRef.current.value = `Product: ${product}`
    }
  }, [])

  return (
    <>
      <PageBreadcrumb />
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <h1 className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
              Request a quote.
            </h1>
            <p className="mt-6 max-w-[54ch] text-[16px] leading-relaxed text-ink-soft">
              Tell us the product, quantity and destination port. We reply with a
              quotation and a lead time.
            </p>

            <form
              className="mt-10 max-w-[680px] border-t border-line pt-8"
              action={formSubmitAction}
              method="POST"
              onSubmit={() => setSubmitting(true)}
            >
              <input ref={nextUrlRef} type="hidden" name="_next" defaultValue="/thank-you?source=quote" />
              <input type="hidden" name="_subject" value="Request Quote - Shreem Exports" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={fieldLabel}>
                    Full name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="company" className={fieldLabel}>Company name</label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    placeholder="Your company"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className={fieldLabel}>
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={fieldLabel}>Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="product_category" className={fieldLabel}>
                  Product category <span className="text-accent">*</span>
                </label>
                <select
                  ref={categoryRef}
                  id="product_category"
                  name="product_category"
                  required
                  defaultValue=""
                  className={fieldClass}
                >
                  <option value="" disabled>Select a category</option>
                  {productCategories.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quantity" className={fieldLabel}>Quantity or volume</label>
                  <input
                    id="quantity"
                    name="quantity"
                    placeholder="e.g. 500 kg, 10 tons"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="destination_country" className={fieldLabel}>Destination country</label>
                  <input
                    id="destination_country"
                    name="destination_country"
                    autoComplete="country-name"
                    placeholder="e.g. USA, UAE, Germany"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="additional_details" className={fieldLabel}>Additional details</label>
                <textarea
                  ref={detailsRef}
                  id="additional_details"
                  name="additional_details"
                  rows={5}
                  placeholder="Specific products, packaging preferences, delivery timeline..."
                  className={fieldClass + " h-auto py-2.5"}
                />
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 items-center justify-center bg-accent px-7 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-accent-deep active:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Sending…" : "Send the request"}
                </button>
                <p id="form-note" className="text-[13px] leading-relaxed text-ink-soft">
                  Fields marked * are required. We use the details only to answer
                  your enquiry. See the{" "}
                  <Link href="/privacy" className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                    privacy policy
                  </Link>.
                </p>
              </div>
            </form>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-line pt-6">
              <h2 className="font-display text-[24px] leading-tight text-ink">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4">
                    <span className="font-display text-[20px] leading-none text-gold-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[20px] leading-tight text-ink">{step.title}</h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <h2 className="font-display text-[24px] leading-tight text-ink">Prefer email?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                Write to the export desk and include the same details.
              </p>
              <div className="mt-4 flex flex-col items-start gap-1">
                <a
                  href="mailto:business@globaltradeshreemexports.com"
                  className="inline-flex min-h-11 items-center break-all text-[15px] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  business@globaltradeshreemexports.com
                </a>
                <a
                  href="tel:+919010710914"
                  className="inline-flex min-h-11 items-center break-all text-[15px] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  +91 90107 10914
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
