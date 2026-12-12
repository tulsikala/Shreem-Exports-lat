import Link from "next/link"
import Image from "next/image"
import { categories, getCategoryLabel } from "@/data/products"

const companyLinks = [
  { name: "About us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
  { name: "Request a quote", href: "/request-quote" },
]

export default function Footer() {
  return (
    <footer className="closing border-t border-line bg-brand-dark text-paper">
      <div className="wrap flex flex-col py-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p className="max-w-[24ch] font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.15] text-paper">
              Indian agri goods, minerals and machinery, shipped worldwide.
            </p>
            <Link href="/" className="mt-8 inline-flex items-center gap-3">
              <Image
                src="/Shreem Export logo.jpeg"
                alt=""
                width={128}
                height={128}
                className="h-14 w-14 object-cover ring-1 ring-gold-ink/40"
              />
              <span className="font-display text-2xl leading-none">Shreem Exports</span>
            </Link>
            <address className="mt-6 space-y-1.5 not-italic text-[15px] leading-relaxed text-paper/70">
              <p>
                6-10-62, Vinayak Nagar, Hal,
                <br />
                Hyderabad, Telangana 500042
              </p>
              <p>GST 36ABRCS3049N1ZL</p>
              <p className="flex flex-col items-start pt-2">
                <a href="tel:+919010710914" className="inline-flex min-h-11 items-center hover:text-paper">
                  +91 90107 10914
                </a>
                <a href="tel:+919494662503" className="inline-flex min-h-11 items-center hover:text-paper">
                  +91 94946 62503
                </a>
                <a
                  href="mailto:business@globaltradeshreemexports.com"
                  className="break-all hover:text-paper max-md:inline-flex max-md:min-h-11 max-md:items-center"
                >
                  business@globaltradeshreemexports.com
                </a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <nav aria-label="Footer">
              <p className="border-t border-paper/15 pt-4 text-[13px] text-paper/50">Company</p>
              <ul className="mt-3 space-y-1">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-paper/80 transition-colors duration-200 hover:text-paper max-md:inline-flex max-md:min-h-11 max-md:items-center"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-paper/15 pt-4 text-[13px] text-paper/50">Catalogue</p>
              <ul className="mt-3 space-y-1">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/products/${category.slug}`}
                      className="text-[15px] text-paper/80 transition-colors duration-200 hover:text-paper max-md:inline-flex max-md:min-h-11 max-md:items-center"
                    >
                      {getCategoryLabel(category)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-paper/15 pt-6 text-[13px] text-paper/60 lg:grid-cols-12 lg:gap-6">
          <p className="lg:col-span-6">
            © {new Date().getFullYear()} Shreem Exports Private Limited
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:col-span-5 lg:col-start-8">
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-paper">
              Privacy policy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-paper">
              Terms of service
            </Link>
            <span className="inline-flex items-center gap-2 text-paper/80">
              Site by
              <Image
                src="/TKA_footer.png"
                alt="Tulasikala Arts"
                width={250}
                height={80}
                className="h-11 w-auto object-contain brightness-110"
              />
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
