import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCategoryBySlug, getCategoryLabel, getAllSlugs } from "@/data/products"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return { title: "Not Found" }
  return {
    title: category.name,
    description: category.description,
  }
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) notFound()

  const label = getCategoryLabel(category)
  const comingSoon = "comingSoon" in category && category.comingSoon

  return (
    <>
      <PageBreadcrumb />
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 pb-14 pt-6 lg:grid-cols-12 lg:items-end lg:px-12 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="text-[13px] text-ink-soft">Export line</p>
            <h1 className="mt-3 max-w-[20ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
              {label}.
            </h1>
            <p className="mt-6 max-w-[58ch] text-[16px] leading-relaxed text-ink-soft">
              {category.description}
            </p>
            <p className="mt-4 text-[13px] text-ink-soft">
              {comingSoon
                ? "In preparation"
                : `${category.products.length} products · Sourced in India, packed to order`}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden border border-line">
              <Image
                src={category.heroImage}
                alt={category.name}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={
                  category.slug === "agricultural-products-exported"
                    ? "object-cover object-[0%_30%]"
                    : "object-cover"
                }
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ink">
            Products
          </h2>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center text-[15px] text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            All export lines
          </Link>
        </div>

        {category.products.length > 0 ? (
          <div className="mt-8 border-y border-line">
            {category.products.map((product, index) => {
              const giTag = "giTag" in product && typeof product.giTag === "string" ? product.giTag : ""
              const enquiryHref = `/request-quote?category=${encodeURIComponent(category.slug)}&product=${encodeURIComponent(product.name)}`

              return (
                <article
                  key={product.name}
                  className="grid grid-cols-1 gap-5 border-b border-line py-8 last:border-b-0 sm:grid-cols-[2.5rem_150px_minmax(0,1fr)] sm:items-start sm:gap-8 lg:grid-cols-[3rem_190px_minmax(0,1fr)_auto]"
                >
                  <span className="hidden font-display text-[22px] leading-none text-ink-soft sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="relative aspect-[4/3] w-full max-w-[190px] overflow-hidden border border-line">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="190px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-[24px] leading-tight text-ink">{product.name}</h3>
                    <p className="mt-1.5 max-w-[58ch] text-[14px] leading-relaxed text-ink-soft">
                      {product.description}
                    </p>
                    <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-[13px]">
                      {product.origin && (
                        <div className="flex gap-2">
                          <dt className="text-ink-soft">Origin</dt>
                          <dd className="text-ink">{product.origin}</dd>
                        </div>
                      )}
                      {product.packaging && (
                        <div className="flex gap-2">
                          <dt className="text-ink-soft">Packing</dt>
                          <dd className="text-ink">{product.packaging}</dd>
                        </div>
                      )}
                      {giTag && (
                        <div className="flex gap-2">
                          <dt className="text-ink-soft">GI tag</dt>
                          <dd className="text-ink">{giTag}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                  <div className="sm:col-start-3 lg:col-start-4">
                    <Link
                      href={enquiryHref}
                      className="inline-flex min-h-11 items-center text-[15px] text-accent underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
                    >
                      Request this product
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-8 border-y border-line py-16">
            <h3 className="font-display text-[26px] leading-tight text-ink">
              This line is being prepared.
            </h3>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
              Write to the export desk and we will tell you when pharmaceutical
              and medical goods are available.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center text-[15px] text-accent underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
            >
              Contact the export desk
            </Link>
          </div>
        )}
      </div>

      <section className="bg-brand-dark" data-surface="dark">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-6 py-20 lg:grid-cols-12 lg:gap-6 lg:px-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] text-paper">
              Interested in {label.toLowerCase()}?
            </h2>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-paper/70">
              Send the product, quantity and destination port. We reply with a
              quotation and a lead time.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <Link
              href={`/request-quote?category=${encodeURIComponent(category.slug)}`}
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
