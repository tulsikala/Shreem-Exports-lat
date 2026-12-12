import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Request a quotation for agricultural products, minerals, machinery, textiles and pharmaceuticals from Shreem Exports.",
}

export default function RequestQuoteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
