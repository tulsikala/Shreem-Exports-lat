import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-40 lg:px-12">
      <p className="text-[13px] text-ink-soft">404</p>
      <h1 className="mt-4 max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
        This page is not in the catalogue.
      </h1>
      <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">
        The address may have changed. The catalogue and the quote desk are still
        here.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link
          href="/products"
          className="inline-flex h-12 items-center bg-accent px-7 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-accent-deep active:bg-accent-deep"
        >
          Browse products
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-[15px] text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}
