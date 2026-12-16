import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { TooltipProvider } from "@/components/ui/tooltip"
import "../globals.css"

// Metadatos SEO: se alinean con el contenido nuevo en el paso 9.
export const metadata: Metadata = {
  title: {
    default: "GOIA - AI Governance Platform",
    template: "%s | GOIA",
  },
  description: "AI Governance SaaS Platform - Compliance, Privacy, Fairness, and Observability for AI Systems",
  keywords: ["AI Governance", "Compliance", "Privacy", "Fairness", "EU AI Act", "Audit"],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={GeistSans.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
