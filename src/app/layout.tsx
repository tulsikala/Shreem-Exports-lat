import type { Metadata, Viewport } from "next"
import { Hanken_Grotesk, Libre_Caslon_Display } from "next/font/google"
import "./globals.css"
import Shell from "./shell"

const caslon = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-caslon",
})

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
})

const siteDescription =
  "Shreem Exports Private Limited - Indian agri goods, minerals, engineering parts and textiles, exported from Hyderabad to buyers worldwide."

export const metadata: Metadata = {
  metadataBase: new URL("https://shreemexports.online"),
  title: {
    default: "Shreem Exports | Premium Indian Exports Worldwide",
    template: "%s | Shreem Exports",
  },
  description: siteDescription,
  openGraph: {
    title: "Shreem Exports | Premium Indian Exports Worldwide",
    description: siteDescription,
    siteName: "Shreem Exports",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/Shreem Export logo.jpeg",
        width: 1254,
        height: 1254,
        alt: "Shreem Exports",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Shreem Exports | Premium Indian Exports Worldwide",
    description: siteDescription,
  },
}

export const viewport: Viewport = {
  themeColor: "#f7f3ea",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${caslon.variable} ${hanken.variable}`} suppressHydrationWarning>
      <body className="flex min-h-svh flex-col bg-paper text-ink antialiased">
        <Shell>{children}</Shell>
      </body>
    </html>
  )
}
