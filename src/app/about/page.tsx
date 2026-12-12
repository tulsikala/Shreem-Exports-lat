import Link from "next/link"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"
import GlobalReachMap from "@/components/home/GlobalReachMap"

const leadership = [
  { role: "Founder", name: "Rajput Sowmya Pratima" },
  { role: "Director", name: "D. Narendar Singh" },
  { role: "Co-director", name: "Manmohan Singh, Sharan Singh Rajput" },
]

const principles = [
  {
    title: "Quality checks",
    body: "The lot is checked at sourcing, at packing and again before dispatch.",
  },
  {
    title: "Direct buying",
    body: "Growers and manufacturers we work with directly, not through a chain of agents.",
  },
  {
    title: "Documents",
    body: "Invoice, packing list and shipping papers prepared before goods leave Hyderabad.",
  },
  {
    title: "Routes",
    body: "Indicative lanes to buyers in Europe, the Americas and Asia.",
  },
]

export const metadata = {
  title: "About Shreem Exports",
  description:
    "A Hyderabad trading house buying rice, cotton, minerals, machinery and textiles directly from Indian growers and manufacturers for export.",
}

export default function AboutPage() {
  return (
    <>
      <PageBreadcrumb />
      <header className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-6 lg:px-12 lg:pb-16">
          <h1 className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
            About Shreem Exports.
          </h1>
          <p className="max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
            A trading house in Hyderabad, buying close to the source.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className="max-w-[62ch] text-[16px] leading-relaxed text-ink-soft">
              Shreem Exports Private Limited sources from growers and manufacturers
              across India: rice and maize from Punjab and Telangana, cotton from
              Gujarat and Maharashtra, turmeric and chilli from Andhra Pradesh,
              granite from Karimnagar and Khammam. Five export lines: agricultural
              goods, minerals, engineering goods, other items and, in preparation,
              pharmaceutical and medical products.
            </p>
            <blockquote className="mt-10 border-l border-gold-ink pl-6 font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.15] text-ink">
              &ldquo;The Best of Bharat to the World.&rdquo;
            </blockquote>
            <p className="mt-8 max-w-[62ch] text-[16px] leading-relaxed text-ink-soft">
              Our work is to bridge small-scale Indian producers and international
              buyers, and to keep the quality and paperwork honest between them.
            </p>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="font-display text-[24px] leading-tight text-ink">Leadership</h2>
            <dl className="mt-5 border-t border-line text-[15px]">
              {leadership.map((person) => (
                <div
                  key={person.role}
                  className="grid grid-cols-1 gap-1 border-b border-line py-3 sm:grid-cols-[6rem_minmax(0,1fr)]"
                >
                  <dt className="text-ink-soft">{person.role}</dt>
                  <dd className="text-ink">{person.name}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-10 font-display text-[24px] leading-tight text-ink">On file</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              DGFT, APEDA, FIEO, FICCI, GCCI, Spice Board, FDA, HALAL, GMP, MSME,
              Udyam and GST.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
              Hyderabad, Telangana.
              <br />
              GST 36ABRCS3049N1ZL.
            </p>
          </aside>
        </div>

        <section className="mt-20 border-t border-line pt-12">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ink">
            How we work.
          </h2>
          <ol className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {principles.map((principle, index) => (
              <li
                key={principle.title}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-line pt-5"
              >
                <span className="font-display text-[22px] leading-none text-gold-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[22px] leading-tight text-ink">{principle.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 border-t border-line pt-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ink">
                Shipping from Hyderabad.
              </h2>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft">
                Indicative routes to buyers in Europe, the Americas and Asia. Ask
                us for current schedules and ports.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="border border-line bg-white p-3 sm:p-6">
                <GlobalReachMap />
              </div>
            </div>
          </div>
        </section>

        <p className="mt-16 text-[15px] leading-relaxed text-ink-soft">
          <Link href="/request-quote" className="text-accent underline decoration-line decoration-1 underline-offset-4 hover:decoration-accent">
            Request a quote
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="text-accent underline decoration-line decoration-1 underline-offset-4 hover:decoration-accent">
            contact the export desk
          </Link>.
        </p>
      </div>
    </>
  )
}
