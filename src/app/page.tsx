import Link from "next/link"
import GlobalReachMap from "@/components/home/GlobalReachMap"
import ProcessFlow from "@/components/home/ProcessFlow"
import { categories, getCategoryLabel } from "@/data/products"

const certifications = [
  { name: "DGFT", src: "/img/cert-dgft.webp" },
  { name: "APEDA", src: "/img/cert-apeda.webp" },
  { name: "MSME", src: "/img/cert-msme.webp" },
  { name: "FIEO", src: "/img/cert-fieo.webp" },
  { name: "FICCI", src: "/img/cert-ficci.webp" },
  { name: "GCCI", src: "/img/cert-gcci.webp" },
  { name: "Udyam", src: "/img/cert-udyam.webp" },
  { name: "GST", src: "/img/cert-gst.webp" },
  { name: "FDA", src: "/img/cert-fda.webp" },
  { name: "Spice Board", src: "/img/cert-spice.webp" },
  { name: "HALAL", src: "/img/cert-halal.webp" },
  { name: "GMP", src: "/img/cert-gmp.webp" },
]

const workingSteps = [
  {
    title: "Spec and destination",
    body: "Product, quantity, packing and the destination port.",
  },
  {
    title: "Quotation and order",
    body: "A price and lead time, buying from growers and manufacturers we work with directly.",
  },
  {
    title: "Inspection of the goods",
    body: "The lot is checked at sourcing, at packing and again before dispatch.",
  },
  {
    title: "Documents and shipping",
    body: "Invoice, packing list and shipping papers are prepared before goods leave Hyderabad.",
  },
]

const catalogueImages: Record<string, string> = {
  "agricultural-products-exported": "catalogue-agri",
  minerals: "catalogue-minerals",
  "engineering-machinary-goods": "catalogue-engineering",
  "other-export-items": "catalogue-other",
  "pharmaceutical-medical-products": "catalogue-pharma",
}

const catalogueNotes: Record<string, string> = {
  "agricultural-products-exported": "Rice, cotton, turmeric and chilli from Indian growers.",
  minerals: "Tan Brown and Maple Brown granite from Telangana.",
  "engineering-machinary-goods": "Machinery, parts and equipment from Hyderabad.",
  "other-export-items": "Plastics, paper, textiles, honey, leather and handicrafts.",
  "pharmaceutical-medical-products": "Pharmaceutical and medical goods, coming soon.",
}

const catalogueAlt: Record<string, string> = {
  "agricultural-products-exported": "Bags of Indian agricultural produce ready for export",
  minerals: "Polished brown granite surface",
  "engineering-machinary-goods": "Engineering and machinery goods packed for export",
  "other-export-items": "Mixed export goods packed in branded cartons",
  "pharmaceutical-medical-products": "Pharmaceutical and medical products in export packing",
}

const catalogueHeadings: Record<string, string> = {
  "engineering-machinary-goods": "Engineering goods",
  "pharmaceutical-medical-products": "Pharmaceutical products",
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/3 hidden w-px bg-line/50 lg:block" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2/3 hidden w-px bg-line/50 lg:block" />
        <div className="wrap relative grid grid-cols-1 items-center gap-10 pb-14 pt-28 md:pb-16 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-32">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.28em] text-gold-ink">
              <span aria-hidden="true" className="inline-block h-px w-10 bg-gold-ink" />
              Hyderabad export house
            </p>
            <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.6rem,5vw,4.25rem)] leading-[1.04] text-ink">
              From Hyderabad, <span className="text-accent">to buyers worldwide.</span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">
              Rice, cotton and spices from growers across India, granite from Telangana,
              and machinery and textiles from Hyderabad&rsquo;s manufacturers — sourced,
              packed to your order, and shipped worldwide.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/request-quote"
                className="inline-flex h-12 items-center bg-accent px-7 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-accent-deep active:bg-accent-deep"
              >
                Request a quote
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center text-[15px] font-medium text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                Browse the catalogue
              </Link>
            </div>
            <div className="mt-10 border-t border-line pt-5">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-ink-soft">
                {["Rice", "Cotton", "Spices", "Granite", "Machinery", "Textiles"].map((item, index) => (
                  <li key={item} className="flex items-center gap-2.5">
                    {index > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-ink" />}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-ink-soft">
                Hyderabad, Telangana · GST 36ABRCS3049N1ZL
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8">
            <span aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 border border-gold-ink/40" />
            <div className="relative h-[300px] overflow-hidden border border-line sm:h-[380px] lg:h-[470px]">
              <img
                src="/img/hero-rice-1280.webp"
                srcSet="/img/hero-rice-640.webp 640w, /img/hero-rice-1280.webp 1280w"
                sizes="(min-width: 1024px) 532px, (min-width: 768px) 45vw, 92vw"
                alt="Long-grain rice packed for shipment at a Hyderabad warehouse"
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-3 border border-paper/20 bg-brand-dark/90 px-4 py-3 text-paper">
                <span className="font-display text-[26px] leading-none">5</span>
                <span className="text-[12px] leading-tight">
                  export lines
                  <br />
                  four shipping now
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registrations marquee */}
      <section aria-label="Registrations on file" className="marquee border-b border-gold-ink/30 bg-accent">
        <div className="marquee-mask overflow-hidden py-6">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="flex items-center gap-10 pr-10">
                {certifications.map((cert) => (
                  <span
                    key={`${copy}-${cert.name}`}
                    className="flex h-20 shrink-0 items-center justify-center bg-accent px-7 ring-1 ring-gold-ink/40"
                  >
                    <img
                      src={cert.src}
                      alt={copy === 0 ? `${cert.name} registration` : ""}
                      className="h-16 w-auto max-w-[210px] object-contain transition duration-300 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section className="border-b border-line lg:h-[1800px]">
        <div className="wrap flex h-full flex-col pt-14 lg:pt-10 pb-[72px]">
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.05] text-ink lg:col-span-6">
              <span className="block max-w-[18ch]">Five lines, one shipping desk.</span>
            </h2>
            <p className="text-[16px] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              Sourced across India, packed to your order.
            </p>
          </div>

          <div className="mt-10 flex flex-1 flex-col gap-5 md:grid-cols-12 md:gap-6">
            {categories.map((category) => {
              const key = catalogueImages[category.slug] ?? "catalogue-agri"
              return (
                <article
                  key={category.slug}
                  className="grid grid-cols-1 gap-5 py-5 md:grid-cols-12 md:items-start md:gap-6"
                >
                  <div className="relative h-[220px] overflow-hidden border border-line md:col-span-6 md:h-[260px]">
                    <img
                      src={`/img/${key}-1280.webp`}
                      srcSet={`/img/${key}-640.webp 640w, /img/${key}-1280.webp 1280w`}
                      sizes="(min-width: 641px) calc(100vw - 128px), calc(100vw - 32px)"
                      alt={catalogueAlt[category.slug] ?? getCategoryLabel(category)}
                      className={`h-full w-full object-cover ${category.slug === "agricultural-products-exported" ? "object-[0%_0%]" : ""}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="md:col-span-5 md:col-start-8">
                    <h3 className="font-display text-[24px] leading-tight text-ink">
                      {catalogueHeadings[category.slug] ?? getCategoryLabel(category)}
                    </h3>
                    <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">
                      {catalogueNotes[category.slug] ?? category.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                      <span className="text-[13px] text-ink-soft">
                        {"comingSoon" in category && category.comingSoon
                          ? "Coming soon"
                          : `${category.products.length} products`}
                      </span>
                      {!("comingSoon" in category && category.comingSoon) && (
                        <Link
                          href={`/products/${category.slug}`}
                          className="inline-flex min-h-11 items-center text-[15px] text-accent underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
                        >
                          See the collection
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* About and registrations */}
      <section className="border-b border-line bg-paper-deep">
        <div className="wrap grid grid-cols-1 items-start gap-12 pb-14 pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-16">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.05] text-ink">
              <span className="block max-w-[16ch]">
                A trading house in Hyderabad, buying close to the source.
              </span>
            </h2>
            <p className="mt-6 max-w-[54ch] text-[16px] leading-relaxed text-ink-soft">
              Shreem Exports Private Limited sources from growers and manufacturers
              across India: rice and maize from Punjab and Telangana, cotton from
              Gujarat and Maharashtra, turmeric and chilli from Andhra Pradesh,
              granite from Karimnagar and Khammam.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex min-h-11 items-center text-[15px] text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
            >
              More about the company
            </Link>
            <p className="mt-6 text-[16px] leading-relaxed text-ink-soft">
              Registrations on file: DGFT, APEDA, FIEO, FICCI, GCCI, Spice Board,
              FDA, HALAL, GMP, MSME, Udyam and GST.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="relative h-[360px] md:h-[480px] lg:h-[572px] overflow-hidden border border-line">
              <img
                src="/img/about-cotton-1280.webp"
                srcSet="/img/about-cotton-640.webp 640w, /img/about-cotton-1280.webp 1280w"
                sizes="(min-width: 641px) calc(100vw - 128px), calc(100vw - 32px)"
                alt="Raw cotton baled at a ginning unit in Telangana"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-b border-line bg-paper-deep lg:h-[900px]">
        <div className="wrap grid h-full grid-cols-1 items-start gap-12 py-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.05] text-ink">
              <span className="block max-w-[14ch]">
                The order, from enquiry to dispatch.
              </span>
            </h2>
            <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-ink-soft">
              One desk handles the enquiry, the inspection and the shipping papers,
              so you know who to call at each stage.
            </p>
            <ol className="mt-8 border-t border-ink/15">
              {workingSteps.map((step) => (
                <li key={step.title} className="border-b border-ink/15 py-4">
                  <h3 className="font-display text-[22px] leading-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative flex h-[320px] items-center justify-center overflow-hidden border border-line bg-paper md:h-[480px] lg:col-span-5 lg:col-start-8 lg:h-[772px]">
            <ProcessFlow />
          </div>
        </div>
      </section>

      {/* Shipping map */}
      <section className="border-b border-line lg:h-[900px]">
        <div className="wrap flex h-full flex-col pt-14 lg:pt-10 pb-[72px]">
          <div className="max-w-[60ch]">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.05] text-ink">
              Shipping from Hyderabad.
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
              Indicative routes to buyers in Europe, the Americas and Asia. Ask us
              for current schedules and ports.
            </p>
          </div>
          <div className="mt-8 min-h-0 flex-1 overflow-hidden border border-line bg-white p-4 lg:p-6">
            <GlobalReachMap />
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-brand-dark text-paper" data-surface="dark">
        <div className="wrap flex flex-col pt-14 pb-10 lg:pt-10 lg:pb-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] text-paper">
                Send us your spec.
              </h2>
              <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-paper/70">
                Tell us the product, quantity and destination. We reply with a
                quotation.
              </p>
            </div>
            <div className="flex flex-col items-start gap-1 lg:col-span-5 lg:col-start-8">
              <Link
                href="/request-quote"
                className="inline-flex h-12 items-center bg-paper px-7 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-paper-deep"
              >
                Request a quote
              </Link>
              <a
                href="mailto:business@globaltradeshreemexports.com"
                className="mt-2 inline-flex min-h-11 items-center break-all text-[15px] text-paper/80 underline decoration-paper/30 decoration-1 underline-offset-4 transition-colors duration-200 hover:text-paper"
              >
                business@globaltradeshreemexports.com
              </a>
              <p className="text-[13px] text-paper/50">+91 90107 10914</p>
            </div>
          </div>

          <figure className="relative mx-auto mt-8 aspect-[1200/280] w-full max-w-[860px] overflow-hidden">
            <svg
              viewBox="0 0 1200 280"
              preserveAspectRatio="xMidYMid meet"
              className="h-full w-full"
              role="img"
              aria-label="Illustrated container ship carrying Shreem Exports cargo from an Indian port."
            >
              <defs>
                <radialGradient id="blob-green" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#14663c" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#14663c" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="blob-gold" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#c5a059" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#c5a059" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="fade-left" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#04160d" stopOpacity="1" />
                  <stop offset="100%" stopColor="#04160d" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="fade-right" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#04160d" stopOpacity="0" />
                  <stop offset="100%" stopColor="#04160d" stopOpacity="1" />
                </linearGradient>
              </defs>
              <rect width="1200" height="280" fill="#04160d" />
              <circle cx="260" cy="110" r="95" fill="url(#blob-green)" className="blob-a" />
              <circle cx="980" cy="88" r="78" fill="url(#blob-gold)" className="blob-b" />

              <circle cx="985" cy="58" r="27" fill="none" stroke="#c5a059" strokeWidth="1.5" opacity="0.5" />
              <circle cx="985" cy="58" r="18" fill="#c5a059" />

              <g transform="translate(0 -70)">
                <path d="M180 118 L186 134 L202 140 L186 146 L180 162 L174 146 L158 140 L174 134 Z" fill="#c5a059" opacity="0.8" />
                <path d="M420 84 L424 95 L435 99 L424 103 L420 114 L416 103 L405 99 L416 95 Z" fill="#c5a059" opacity="0.6" />
                <path d="M1080 210 L1084 221 L1095 225 L1084 229 L1080 240 L1076 229 L1065 225 L1076 221 Z" fill="#c5a059" opacity="0.7" />
              </g>

              <g className="ship-sail">
                <g transform="translate(0 190) scale(0.58)">
                  <path
                    d="M-142 14 Q-215 28 -295 16"
                    stroke="#f7f3ea"
                    strokeWidth="2.5"
                    opacity="0.45"
                    strokeDasharray="10 12"
                    strokeLinecap="round"
                    fill="none"
                    className="wave-flow"
                  />
                  <path
                    d="M-138 24 Q-190 34 -240 28"
                    stroke="#f7f3ea"
                    strokeWidth="2"
                    opacity="0.3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <g className="ship-bob">
                    <circle cx="-139" cy="-102" r="7" fill="#f7f3ea" className="puff" />
                    <circle cx="-139" cy="-104" r="9" fill="#f7f3ea" className="puff" style={{ animationDelay: "0.85s" }} />
                    <circle cx="-139" cy="-106" r="12" fill="#f7f3ea" className="puff" style={{ animationDelay: "1.7s" }} />

                    <path d="M-152 -94 h26 v52 h-26 Z" fill="#083a23" opacity="0.95" />
                    <rect x="-152" y="-94" width="26" height="10" rx="5" fill="#c5a059" />
                    <path d="M-128 -86 h48 v68 h-48 Z" fill="#0c4a2e" opacity="0.9" />
                    <rect x="-120" y="-74" width="32" height="14" rx="3" fill="#f7f3ea" opacity="0.9" />
                    <rect x="-120" y="-54" width="32" height="10" rx="3" fill="#f7f3ea" opacity="0.55" />

                    <g stroke="#04160d" strokeWidth="1.5">
                      <path d="M-66 -58 h56 v40 h-56 Z" fill="#14663c" opacity="0.9" />
                      <path d="M-2 -58 h56 v40 h-56 Z" fill="#8a6825" opacity="0.9" />
                      <path d="M62 -58 h56 v40 h-56 Z" fill="#2e6f7a" opacity="0.9" />
                      <path d="M-52 -94 h56 v36 h-56 Z" fill="#1d6a44" opacity="0.85" />
                      <path d="M12 -94 h56 v36 h-56 Z" fill="#a35d43" opacity="0.85" />
                    </g>

                    <line x1="118" y1="-18" x2="118" y2="-66" stroke="#c5a059" strokeWidth="3" strokeLinecap="round" />
                    <polygon points="118,-66 142,-59 118,-51" fill="#c5a059" className="flag-wave" />

                    <polygon
                      points="-140,-18 128,-18 144,-4 106,30 -104,30 -128,2"
                      fill="#083a23"
                      stroke="#c5a059"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <line x1="-120" y1="-11" x2="110" y2="-11" stroke="#c5a059" strokeWidth="2" opacity="0.6" />
                    <g fill="#c5a059" opacity="0.85">
                      <circle cx="-72" cy="-5" r="3.2" />
                      <circle cx="-24" cy="-5" r="3.2" />
                      <circle cx="24" cy="-5" r="3.2" />
                      <circle cx="72" cy="-5" r="3.2" />
                    </g>
                    <text
                      x="0"
                      y="25"
                      textAnchor="middle"
                      className="fill-paper font-display text-[22px] font-semibold"
                      letterSpacing="4"
                    >
                      SHREEM
                    </text>
                    <g fill="#f7f3ea" opacity="0.7">
                      <circle cx="154" cy="24" r="3.5" />
                      <circle cx="168" cy="30" r="2.8" />
                      <circle cx="180" cy="24" r="2.2" />
                    </g>
                  </g>
                </g>
              </g>

              <rect x="0" y="0" width="170" height="280" fill="url(#fade-left)" />
              <rect x="1030" y="0" width="170" height="280" fill="url(#fade-right)" />

              <path
                d="M-60 212 q75 -16 150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0"
                fill="none"
                stroke="#c5a059"
                strokeWidth="2.5"
                opacity="0.55"
                strokeLinecap="round"
                className="wave-drift-a"
              />
              <path
                d="M-60 252 q75 -14 150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0"
                fill="none"
                stroke="#f7f3ea"
                strokeWidth="2"
                opacity="0.28"
                strokeLinecap="round"
                className="wave-drift-b"
              />
              <g fill="#f7f3ea">
                <circle cx="180" cy="208" r="3" opacity="0.7" />
                <circle cx="520" cy="220" r="2.5" opacity="0.5" />
                <circle cx="860" cy="210" r="3" opacity="0.7" />
                <circle cx="1050" cy="224" r="2.5" opacity="0.5" />
              </g>
            </svg>
          </figure>
        </div>
      </section>
    </>
  )
}
