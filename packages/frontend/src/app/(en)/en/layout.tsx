import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import "../../globals.css"

// SEO metadata: aligned with the new content in step 9.
export const metadata: Metadata = {
  title: "GOIA - AI Governance Platform",
}

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">{children}</body>
    </html>
  )
}
