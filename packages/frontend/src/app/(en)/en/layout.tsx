import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import "../../globals.css"

const SITE_URL = "https://diversastudio.github.io/GOIA/"
const PAGE_URL = `${SITE_URL}en/`
const title = "GOIA — AI governance for small and mid-sized organizations"
const description =
  "GOIA helps NGOs, universities and civil society organizations understand which AI laws apply to them in each country, clarify their AI governance policy and assess their compliance, grounded in human rights. Developed by Diversa (Ecuador)."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "AI governance",
    "regulatory compliance",
    "AI regulation",
    "Latin America",
    "small organizations",
    "civil society",
    "human rights",
    "accountability",
  ],
  authors: [{ name: "Diversa", url: "https://diversa.studio/" }],
  creator: "Diversa",
  alternates: {
    canonical: PAGE_URL,
    languages: { es: SITE_URL, en: PAGE_URL },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_419"],
    url: PAGE_URL,
    siteName: "GOIA",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
}

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">{children}</body>
    </html>
  )
}
