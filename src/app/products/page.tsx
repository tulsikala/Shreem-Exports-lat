import Link from "next/link"
import Image from "next/image"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"
import { categories, getCategoryLabel } from "@/data/products"

export const metadata = {
  title: "The export catalogue",
  description:
    "The Shreem Exports catalogue: agricultural products, minerals, engineering and machinery goods, textiles and pharmaceuticals, sourced in India and packed to order.",
}

export default function ProductsPage() {
  return (
    <>
      <PageBreadcrumb />
      <header className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-6 lg:px-12 lg:pb-16">
          <h1 className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
            The export catalogue.
          </h1>
          <p className="mt-6 max-w-[58ch] text-[16px] leading-relaxed text-ink-soft">
            Five lines of goods, four shipping now. Every item is sourced in
            India and packed to the buyer&rsquo;s order.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="border-y border-line">
          {categories.map((category, index) => {
            const comingSoon = "comingSoon" in category && category.comingSoon
            const label = getCategoryLabel(category)
            return (
              <article
                key={category.slug}
                className="grid grid-cols-1 gap-5 border-b border-line py-8 last:border-b-0 sm:grid-cols-[2.5rem_150px_minmax(0,1fr)] sm:items-center sm:gap-8 lg:grid-cols-[3rem_190px_minmax(0,1fr)_auto]"
              >
                <span className="hidden font-display text-[22px] leading-none text-ink-soft sm:block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative h-[112px] w-[150px] overflow-hidden border border-line lg:h-[142px] lg:w-[190px]">
                  <Image
                    src={category.image}
                    alt={label}
                    fill
                    sizes="190px"
                    className={
                      category.slug === "agricultural-products-exported"
                        ? "object-cover object-left"
                        : "object-cover"
                    }
                  />
                </div>
                <div>
                  <h2 className="font-display text-[24px] leading-tight text-ink">
                    <Link href={`/products/${category.slug}`} className="transition-colors hover:text-accent">
                      {label}
                    </Link>
                  </h2>
                  <p className="mt-1.5 max-w-[58ch] text-[14px] leading-relaxed text-ink-soft">
                    {category.description}
                  </p>
                </div>
                <div className="flex items-baseline gap-6 sm:col-start-3 lg:col-start-4 lg:flex-col lg:items-start lg:gap-1.5">
                  <span className="text-[13px] text-ink-soft">
                    {comingSoon ? "Coming soon" : `${category.products.length} products`}
                  </span>
                  {!comingSoon && (
                    <Link
                      href={`/products/${category.slug}`}
                      className="inline-flex min-h-11 items-center text-[15px] text-accent underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
                    >
                      See the collection
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <section className="bg-brand-dark" data-surface="dark">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-6 py-20 lg:grid-cols-12 lg:gap-6 lg:px-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] text-paper">
              Need a custom order?
            </h2>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-paper/70">
              Bulk quantities, private packing and mixed containers are quoted on
              request. Send the product, quantity and destination port.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <Link
              href="/request-quote"
              className="inline-flex h-12 items-center bg-paper px-7 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-paper-deep"
            >
              Request a quote
            </Link>
            <a
              href="mailto:business@globaltradeshreemexports.com"
              className="inline-flex min-h-11 items-center break-all text-[15px] text-paper/80 underline decoration-paper/30 decoration-1 underline-offset-4 transition-colors duration-200 hover:text-paper"
            >
              business@globaltradeshreemexports.com
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
