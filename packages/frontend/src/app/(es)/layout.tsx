import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { TooltipProvider } from "@/components/ui/tooltip"
import "../globals.css"

const SITE_URL = "https://diversastudio.github.io/GOIA/"
const title = "GOIA — Gobernanza de IA para organizaciones pequeñas y medianas"
const description =
  "GOIA ayuda a ONG, universidades y organizaciones de sociedad civil a entender qué leyes de IA les aplican en cada país, aclarar su política de gobernanza de IA y evaluar su cumplimiento, con enfoque de derechos humanos. Desarrollado por Diversa (Ecuador)."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | GOIA",
  },
  description,
  keywords: [
    "gobernanza de IA",
    "cumplimiento normativo",
    "regulación de IA",
    "América Latina",
    "organizaciones pequeñas",
    "sociedad civil",
    "derechos humanos",
    "rendición de cuentas",
    "AI governance",
  ],
  authors: [{ name: "Diversa", url: "https://diversa.studio/" }],
  creator: "Diversa",
  alternates: {
    canonical: SITE_URL,
    languages: { es: SITE_URL, en: `${SITE_URL}en/` },
  },
  openGraph: {
    type: "website",
    locale: "es_419",
    alternateLocale: ["en_US"],
    url: SITE_URL,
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={GeistSans.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
