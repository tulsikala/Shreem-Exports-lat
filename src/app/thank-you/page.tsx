"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"

const nextSteps = [
  {
    title: "We read the request",
    body: "Product, quantity, packing and destination port.",
  },
  {
    title: "We reply",
    body: "A price and lead time, usually within 24 hours on working days.",
  },
  {
    title: "You confirm the order",
    body: "The lot is checked at sourcing, at packing and again before dispatch.",
  },
]

function ThankYouContent() {
  const searchParams = useSearchParams()
  const source = searchParams.get("source")

  const title = source === "quote" ? "Quote request received." : "Message received."
  const description =
    source === "quote"
      ? "Thank you for the enquiry. The export desk will review the product, quantity and destination, then reply with a quotation."
      : "Thank you for writing. The export desk will read your message and reply as soon as possible."

  return (
    <>
      <PageBreadcrumb />
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-10 lg:px-12">
        <div className="max-w-[720px]">
          <h1 className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
            {title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
            {description}
          </p>

          <div className="mt-12 border-t border-line pt-8">
            <h2 className="font-display text-[24px] leading-tight text-ink">What happens next</h2>
            <ol className="mt-6 border-t border-line">
              {nextSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-line py-5"
                >
                  <span className="font-display text-[22px] leading-none text-gold-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] leading-tight text-ink">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/products"
              className="inline-flex h-12 items-center bg-accent px-7 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-accent-deep active:bg-accent-deep"
            >
              Browse the catalogue
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-[15px] text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default function ThankYouPage() {
  return (
    <Suspense>
      <ThankYouContent />
    </Suspense>
  )
}
