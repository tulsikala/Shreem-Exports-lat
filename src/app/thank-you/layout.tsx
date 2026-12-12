import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your enquiry has reached the Shreem Exports export desk.",
  robots: { index: false },
}

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
