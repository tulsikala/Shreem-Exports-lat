import type { Metadata } from "next"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for using Shreem Exports website and services.",
}

const lastUpdated = "May 26, 2026"

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageBreadcrumb />
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-10 lg:px-12">
        <article className="max-w-[760px]">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
            Terms and conditions.
          </h1>
          <p className="mt-4 text-[13px] text-ink-soft">Last updated: {lastUpdated}</p>

          <div className="mt-10 space-y-9">
            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">1. Acceptance of terms</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                By accessing or using this website, you agree to be bound by these Terms and Conditions. If you do not
                agree, please do not use this website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">2. About our services</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                Shreem Exports Private Limited provides information about products and export services. Content on this
                website is for general business information and inquiry purposes only.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">3. Quotations, orders, and availability</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-ink-soft">
                <li>All quotations are subject to product availability and confirmation.</li>
                <li>Prices, lead times, and specifications may vary based on market and logistics conditions.</li>
                <li>Final commercial terms are governed by separate written agreements or purchase contracts.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">4. User responsibilities</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                You agree not to misuse this website, including attempts to:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-ink-soft">
                <li>Interfere with site operations, security, or availability.</li>
                <li>Submit false, misleading, or unlawful inquiries.</li>
                <li>Use content in violation of applicable laws.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">5. Intellectual property</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                All website content, including logos, text, visuals, and design elements, is owned by or licensed to
                Shreem Exports unless otherwise stated. Unauthorized copying, distribution, or commercial use is not
                permitted.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">6. Disclaimer and limitation of liability</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                Website information is provided &quot;as is&quot; without warranties of any kind. To the maximum extent allowed
                by law, Shreem Exports is not liable for indirect, incidental, or consequential damages resulting from
                use of this website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">7. Third-party links</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                This website may include links to third-party websites. We are not responsible for third-party content,
                policies, or practices.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">8. Governing law</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                These Terms and Conditions are governed by the laws of India. Any disputes shall be subject to the
                jurisdiction of courts in Hyderabad, Telangana.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">9. Updates to terms</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                We may revise these Terms and Conditions at any time. Continued use of the website after updates means
                you accept the revised terms.
              </p>
            </section>

            <section className="border-t border-line pt-6">
              <h2 className="font-display text-[26px] leading-tight text-ink">10. Contact us</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                For questions regarding these Terms and Conditions, please contact us at:
              </p>
              <a
                href="mailto:business@globaltradeshreemexports.com"
                className="mt-2 inline-flex min-h-11 items-center break-all text-[16px] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                business@globaltradeshreemexports.com
              </a>
              <p className="text-[15px] text-ink-soft">Shreem Exports Private Limited, Hyderabad, Telangana, India.</p>
            </section>
          </div>
        </article>
      </div>
    </>
  )
}
