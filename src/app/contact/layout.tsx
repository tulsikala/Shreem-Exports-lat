import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Shreem Exports",
  description:
    "Contact the Shreem Exports export desk in Hyderabad with a question, or request a priced quotation.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
