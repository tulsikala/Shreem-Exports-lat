"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const wasOpen = React.useRef(false)

  React.useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  React.useEffect(() => {
    if (!mobileOpen) {
      if (wasOpen.current) triggerRef.current?.focus()
      wasOpen.current = false
      return
    }

    wasOpen.current = true
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false)
        return
      }
      if (event.key !== "Tab" || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [mobileOpen])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <>
      <header className="nav fixed inset-x-0 top-0 z-50 border-b border-paper/15 bg-brand-dark/95 backdrop-blur-sm">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="wrap flex h-20 items-center justify-between gap-4 lg:gap-8">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Shreem Exports, home">
            <Image
              src="/Shreem Export logo.jpeg"
              alt=""
              width={112}
              height={112}
              className="h-14 w-14 shrink-0 bg-brand-dark object-cover ring-1 ring-gold-ink/60"
              priority
            />
            <span className="whitespace-nowrap font-display text-[22px] font-semibold leading-none tracking-[0.06em] text-paper">
              SHREEM EXPORTS
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex min-h-11 items-center text-[15px] leading-none transition-colors duration-200",
                  isActive(item.href)
                    ? "text-paper underline decoration-[#c5a059] decoration-[1.5px] underline-offset-[10px]"
                    : "text-paper/75 hover:text-paper"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/request-quote"
              className="inline-flex h-11 items-center bg-paper px-6 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-paper-deep active:bg-paper-deep"
            >
              Request a quote
            </Link>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-paper/25 text-paper lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col bg-brand-dark text-paper lg:hidden"
        >
          <div className="flex h-20 items-center justify-between border-b border-paper/15 px-6">
            <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
              <Image
                src="/Shreem Export logo.jpeg"
                alt=""
                width={112}
                height={112}
                className="h-14 w-14 shrink-0 bg-brand-dark object-cover ring-1 ring-gold-ink/60"
              />
              <span className="font-display text-xl font-semibold tracking-[0.06em] text-paper">SHREEM EXPORTS</span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center border border-paper/25 text-paper"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col px-6 py-8" aria-label="Mobile">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "inline-flex min-h-14 items-center border-b border-paper/15 font-display text-2xl",
                  isActive(item.href) ? "text-[#c5a059]" : "text-paper"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/request-quote"
              onClick={() => setMobileOpen(false)}
              className="mt-8 inline-flex h-12 items-center justify-center bg-paper px-6 text-base font-medium text-ink active:bg-paper-deep"
            >
              Request a quote
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
