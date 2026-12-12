import type { Metadata } from "next"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Shreem Exports Private Limited.",
}

const lastUpdated = "May 26, 2026"

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBreadcrumb />
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-10 lg:px-12">
        <article className="max-w-[760px]">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
            Privacy policy.
          </h1>
          <p className="mt-4 text-[13px] text-ink-soft">Last updated: {lastUpdated}</p>

          <div className="mt-10 space-y-9">
            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">1. Introduction</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                Shreem Exports Private Limited (&quot;Shreem Exports&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects your privacy and is
                committed to protecting your personal information. This Privacy Policy explains how we collect, use,
                disclose, and protect information when you visit our website or contact us through our forms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">2. Information we collect</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                We may collect the following information:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-ink-soft">
                <li>Contact details such as name, email address, phone number, and company name.</li>
                <li>Business inquiry details such as product category, quantity, destination country, and notes.</li>
                <li>Technical data such as browser type, device information, and basic usage analytics.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">3. How we use your information</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                We use collected information to:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-ink-soft">
                <li>Respond to your inquiries and provide quotations.</li>
                <li>Process and manage business communication related to exports and services.</li>
                <li>Improve website performance, content relevance, and user experience.</li>
                <li>Comply with legal, regulatory, and operational requirements.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">4. Data sharing and security</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                We do not sell your personal information. We may share information only with trusted service providers
                and partners who help us operate our business, and only to the extent necessary.
              </p>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                We implement reasonable technical and organizational safeguards to protect your data. However, no
                method of internet transmission is fully secure, and absolute security cannot be guaranteed.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">5. Data retention</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                We retain information only as long as needed for inquiry handling, business records, legal compliance,
                and legitimate operational purposes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">6. Your rights</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                Depending on applicable law, you may request access, correction, or deletion of your personal data, or
                object to certain processing. To make a request, contact us using the details below.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">7. Third-party services</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                Our website may include links or integrations provided by third parties. We are not responsible for the
                privacy practices of third-party websites or services.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[26px] leading-tight text-ink">8. Changes to this policy</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                We may update this Privacy Policy from time to time. Updated versions will be posted on this page with
                a revised &quot;Last updated&quot; date.
              </p>
            </section>

            <section className="border-t border-line pt-6">
              <h2 className="font-display text-[26px] leading-tight text-ink">9. Contact us</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                For privacy-related questions, please contact us at:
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
