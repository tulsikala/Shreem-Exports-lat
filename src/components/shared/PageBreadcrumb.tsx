"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const nameMap: Record<string, string> = {
  about: "About",
  products: "Products",
  contact: "Contact",
  gallery: "Gallery",
  "request-quote": "Request a quote",
  privacy: "Privacy",
  terms: "Terms",
  "thank-you": "Thank you",
  "agricultural-products-exported": "Agricultural products",
  minerals: "Mineral & natural resources",
  "engineering-machinary-goods": "Engineering & machinery",
  "other-export-items": "Other export items",
  "pharmaceutical-medical-products": "Pharmaceutical & medical",
}

function labelFor(segment: string) {
  return (
    nameMap[segment] ??
    segment.replace(/-/g, " ").replace(/\b\w/g, (character) => character.toUpperCase())
  )
}

export default function PageBreadcrumb() {
  const pathname = usePathname()
  if (pathname === "/") return null

  const segments = pathname.split("/").filter(Boolean)

  return (
    <div className="mx-auto max-w-[1440px] px-6 pt-28 lg:px-12">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink-soft">
          <li>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Home
            </Link>
          </li>
          {segments.map((segment, index) => {
            const href = `/${segments.slice(0, index + 1).join("/")}`
            const isLast = index === segments.length - 1
            return (
              <li key={segment} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="text-line">/</span>
                {isLast ? (
                  <span aria-current="page" className="text-ink">{labelFor(segment)}</span>
                ) : (
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {labelFor(segment)}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}
