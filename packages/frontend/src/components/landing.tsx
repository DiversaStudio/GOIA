"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

type Lang = "es" | "en"

const copy = {
  es: {
    nav: {
      cta: "Contáctanos",
      switchLang: "EN",
      switchLangLabel: "Read in English",
    },
    hero: {
      tag: "Gobernanza de IA · Cumplimiento normativo · Derechos humanos",
      title: "Entiende qué normas de IA te aplican y cómo cumplirlas",
      description:
        "GOIA ayuda a ONG, universidades, organizaciones de sociedad civil y organismos internacionales a identificar las leyes y normas de IA de cada país donde trabajan, aclarar su política de gobernanza y evaluar su cumplimiento, con enfoque de derechos humanos, transparencia y rendición de cuentas.",
      note: "Mapeo normativo con IA, revisado por personas expertas.",
      ctaPrimary: "Agenda una conversación",
      ctaSecondary: "Cómo funciona",
    },
    problem: {
      title: "El problema",
      lead: "Las organizaciones pequeñas y medianas ya usan IA en su trabajo diario, muchas veces con datos de personas en situación de vulnerabilidad. Saber qué normas deben cumplir y cómo gobernar ese uso no debería depender de poder pagar una consultoría.",
      tensions: [
        {
          concept: "Herramientas pensadas para el Norte Global",
          body: "Las herramientas de gobernanza de IA disponibles fueron diseñadas para Estados Unidos, Canadá y Europa. Parten de sus leyes, sus instituciones y sus presupuestos, y no se ajustan a la realidad de las organizaciones latinoamericanas.",
        },
        {
          concept: "Cumplimiento fuera de alcance",
          body: "Evaluar el cumplimiento normativo suele requerir consultorías especializadas que las ONG, universidades, organizaciones humanitarias y de sociedad civil no pueden costear. El resultado es que muchas usan IA sin una política clara ni certeza sobre sus obligaciones.",
        },
        {
          concept: "Normativa fragmentada por país",
          body: "Cada país regula la IA, los datos personales y la transparencia de forma distinta, y esas normas cambian. Una organización que trabaja en varios países tiene que reconstruir ese mapa por su cuenta, oficina por oficina.",
        },
        {
          concept: "Dependencia de proveedores que no se pueden auditar",
          body: "Las organizaciones usan modelos y servicios de IA de terceros que cambian sin aviso y sobre los que tienen poca visibilidad. Responden por el uso de esa tecnología sin poder verificar cómo funciona.",
        },
      ],
    },
    how: {
      title: "Cómo funciona",
      description:
        "GOIA combina inteligencia artificial con revisión humana. La IA acelera el trabajo de sistematizar normas; las conclusiones las validan personas expertas.",
      steps: [
        {
          number: "01",
          title: "Mapeo normativo por país",
          description:
            "Usamos IA para identificar y sistematizar las leyes y normas sobre IA, datos personales y transparencia de cada país donde trabaja la organización.",
        },
        {
          number: "02",
          title: "Revisión humana experta",
          description:
            "Nuestro equipo revisa manualmente todo el mapeo antes de usarlo. Ningún resultado llega a la organización sin pasar por una persona.",
        },
        {
          number: "03",
          title: "Evaluación de la organización",
          description:
            "Contrastamos cómo usa la organización la IA y qué políticas tiene con las normas que le aplican, para evaluar su nivel de cumplimiento.",
        },
        {
          number: "04",
          title: "Recomendaciones y política de gobernanza",
          description:
            "Entregamos recomendaciones concretas y ayudamos a aclarar su política de gobernanza de IA, con enfoque de derechos humanos, transparencia y rendición de cuentas.",
        },
      ],
    },
    usage: {
      title: "Dónde se ha usado",
      description:
        "GOIA ya se ha aplicado con organizaciones de distintos tipos y regiones. Nació en América Latina, pero no se limita a ella.",
      cases: [
        {
          tag: "Organizaciones humanitarias internacionales",
          body: "Probado con organizaciones humanitarias internacionales. En una de ellas se usó en más de 13 oficinas para aclarar su política de gobernanza de IA y qué leyes cumple en cada país.",
        },
        {
          tag: "Universidad · Ecuador",
          body: "Probado con una universidad ecuatoriana.",
        },
        {
          tag: "Organización europea",
          body: "Aplicado fuera de América Latina, con una organización con sede en Europa.",
        },
        {
          tag: "KHIPUx · Quito, 2026",
          body: "Usado en sesiones prácticas durante KHIPUx.",
        },
        {
          tag: "En curso · Ecuador",
          body: "Pilotos en curso con organizaciones ecuatorianas.",
        },
      ],
    },
    whyItMatters: {
      title: "Por qué importa",
      description:
        "La gobernanza de la IA no es solo un problema técnico. Es un problema de poder: quién decide cómo funcionan los sistemas, quién tiene acceso a esa información y quién puede cuestionarla. Si solo las grandes instituciones del Norte Global pueden pagar por entender las reglas, las demás quedan obligadas a acatarlas sin poder discutirlas. GOIA busca que las organizaciones pequeñas tengan las herramientas para gobernar la IA que usan y rendir cuentas sobre ella.",
    },
    roadmap: {
      title: "Hoja de ruta",
      description: "Del cumplimiento normativo a la auditoría de la cadena de valor de la IA.",
      stages: [
        {
          label: "Hoy",
          title: "Cumplimiento normativo",
          description:
            "Mapeo normativo por país con IA y revisión humana, evaluación de cumplimiento y apoyo para aclarar la política de gobernanza de IA de cada organización.",
          status: "current",
        },
        {
          label: "Próximo",
          title: "Pilotos y componentes abiertos",
          description:
            "Pilotos en curso con organizaciones en Ecuador y publicación de componentes abiertos, empezando por el mapeo normativo.",
          status: "upcoming",
        },
        {
          label: "Visión",
          title: "Auditar la cadena de valor de la IA",
          description:
            "Ir más allá del cumplimiento normativo: auditar toda la cadena de valor de la IA que usan las organizaciones: los proveedores, los modelos y los cambios que esos modelos sufren con el tiempo.",
          status: "future",
        },
      ],
    },
    openness: {
      title: "Componentes abiertos",
      description:
        "Diversa publicará componentes de GOIA como recursos abiertos, empezando por el mapeo normativo por país, para que otras organizaciones puedan usarlos, revisarlos y mejorarlos. La gobernanza de la IA no debería depender de herramientas cerradas.",
    },
    contact: {
      title: "Equipo y contacto",
      builtBy: "GOIA es desarrollado por",
      builtByOrg: "Diversa",
      builtBySuffix: ", una organización ecuatoriana.",
      body: "¿Quieres usar GOIA en tu organización, sumarte a un piloto o colaborar con el mapeo normativo? Escríbenos.",
      emailLabel: "Correo",
    },
    footer: {
      tagline: "Gobernanza de IA para organizaciones pequeñas y medianas",
      copy: "© 2026 GOIA · Diversa. Todos los derechos reservados.",
      credit: "Desarrollado por Diversa",
    },
  },
  en: {
    nav: {
      cta: "Contact us",
      switchLang: "ES",
      switchLangLabel: "Leer en español",
    },
    hero: {
      tag: "AI governance · Regulatory compliance · Human rights",
      title: "Know which AI rules apply to you, and how to meet them",
      description:
        "GOIA helps NGOs, universities, civil society organizations and international agencies identify the AI laws and standards in each country where they operate, clarify their AI governance policy and assess their compliance — grounded in human rights, transparency and accountability.",
      note: "AI-assisted regulatory mapping, reviewed by human experts.",
      ctaPrimary: "Book a conversation",
      ctaSecondary: "How it works",
    },
    problem: {
      title: "The problem",
      lead: "Small and mid-sized organizations already use AI in their everyday work, often with data about people in vulnerable situations. Knowing which rules apply and how to govern that use shouldn't depend on being able to afford a consultancy.",
      tensions: [
        {
          concept: "Tools built for the Global North",
          body: "Existing AI governance tools were designed for the United States, Canada and Europe. They assume those countries' laws, institutions and budgets, and they don't fit the reality of organizations in Latin America.",
        },
        {
          concept: "Compliance out of reach",
          body: "Assessing regulatory compliance usually means hiring specialized consultants — something most NGOs, universities, humanitarian groups and civil society organizations simply can't afford. Many end up using AI without a clear policy or any certainty about their obligations.",
        },
        {
          concept: "Regulation fragmented by country",
          body: "Every country regulates AI, personal data and transparency differently, and those rules keep changing. An organization working across several countries has to rebuild that map on its own, office by office.",
        },
        {
          concept: "Dependence on providers they can't audit",
          body: "Organizations rely on third-party AI models and services that change without notice and offer little visibility. They are accountable for how that technology is used, yet have no way to verify how it works.",
        },
      ],
    },
    how: {
      title: "How it works",
      description:
        "GOIA pairs artificial intelligence with human review. AI speeds up the work of organizing regulations; human experts validate every conclusion.",
      steps: [
        {
          number: "01",
          title: "Country-by-country regulatory mapping",
          description:
            "We use AI to identify and organize the laws and standards on AI, personal data and transparency in each country where the organization works.",
        },
        {
          number: "02",
          title: "Expert human review",
          description:
            "Our team manually reviews the entire mapping before it is used. No result reaches an organization without passing through a person.",
        },
        {
          number: "03",
          title: "Organizational assessment",
          description:
            "We compare how the organization uses AI, and the policies it has in place, against the rules that apply to it, to assess its level of compliance.",
        },
        {
          number: "04",
          title: "Recommendations and governance policy",
          description:
            "We deliver concrete recommendations and help clarify the organization's AI governance policy, grounded in human rights, transparency and accountability.",
        },
      ],
    },
    usage: {
      title: "Where it has been used",
      description:
        "GOIA has already been applied with different kinds of organizations, in different regions. It was born in Latin America, but it isn't limited to it.",
      cases: [
        {
          tag: "International humanitarian organizations",
          body: "Tested with international humanitarian organizations. One of them used it across more than 13 offices to clarify its AI governance policy and which laws it complies with in each country.",
        },
        {
          tag: "University · Ecuador",
          body: "Tested with a university in Ecuador.",
        },
        {
          tag: "European organization",
          body: "Applied outside Latin America, with an organization based in Europe.",
        },
        {
          tag: "KHIPUx · Quito, 2026",
          body: "Used in hands-on sessions at KHIPUx.",
        },
        {
          tag: "Ongoing · Ecuador",
          body: "Pilots currently underway with organizations in Ecuador.",
        },
      ],
    },
    whyItMatters: {
      title: "Why it matters",
      description:
        "AI governance is not just a technical problem. It is a question of power: who decides how systems work, who gets to see that information, and who can challenge it. If only large institutions in the Global North can afford to understand the rules, everyone else is left following them without a say. GOIA aims to give small organizations the tools to govern the AI they use and to be accountable for it.",
    },
    roadmap: {
      title: "Roadmap",
      description: "From regulatory compliance to auditing the AI value chain.",
      stages: [
        {
          label: "Today",
          title: "Regulatory compliance",
          description:
            "AI-assisted, human-reviewed regulatory mapping by country, compliance assessment, and support to clarify each organization's AI governance policy.",
          status: "current",
        },
        {
          label: "Next",
          title: "Pilots and open components",
          description:
            "Ongoing pilots with organizations in Ecuador, and the release of open components, starting with the regulatory mapping.",
          status: "upcoming",
        },
        {
          label: "Vision",
          title: "Auditing the AI value chain",
          description:
            "Going beyond regulatory compliance to audit the full AI value chain organizations depend on: the providers, the models, and the changes those models go through over time.",
          status: "future",
        },
      ],
    },
    openness: {
      title: "Open components",
      description:
        "Diversa will release parts of GOIA as open resources, starting with the country-by-country regulatory mapping, so other organizations can use, review and improve them. AI governance shouldn't depend on closed tools.",
    },
    contact: {
      title: "Team and contact",
      builtBy: "GOIA is developed by",
      builtByOrg: "Diversa",
      builtBySuffix: ", an organization based in Ecuador.",
      body: "Want to use GOIA in your organization, join a pilot, or contribute to the regulatory mapping? Get in touch.",
      emailLabel: "Email",
    },
    footer: {
      tagline: "AI governance for small and mid-sized organizations",
      copy: "© 2026 GOIA · Diversa. All rights reserved.",
      credit: "Developed by Diversa",
    },
  },
}

// Correo de contacto público de la landing.
const CONTACT_EMAIL = "diana@diversa.studio"

// Rutas de cada idioma (Next añade el basePath /GOIA automáticamente).
const homeHref: Record<Lang, string> = { es: "/", en: "/en/" }
const otherLang: Record<Lang, Lang> = { es: "en", en: "es" }

export default function Landing({ lang }: { lang: Lang }) {
  const [scrolled, setScrolled] = useState(false)
  const t = copy[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: "#F2EDE3", color: "#1C2419" }}>

      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "rgba(31,43,26,0.97)" : "#1F2B1A",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="container mx-auto px-6 flex h-14 items-center justify-between max-w-6xl">
          <Link href={homeHref[lang]} className="text-base font-semibold tracking-widest uppercase" style={{ color: "#E8E2D6", letterSpacing: "0.2em" }}>
            GOIA
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href={homeHref[otherLang[lang]]}
              hrefLang={otherLang[lang]}
              aria-label={t.nav.switchLangLabel}
              className="text-xs font-medium tracking-wider uppercase px-2 py-1 rounded transition-colors"
              style={{ color: "#A8B89A", border: "1px solid rgba(168,184,154,0.3)" }}
            >
              {t.nav.switchLang}
            </Link>
            <a
              href="#contact"
              className="text-xs font-medium tracking-wider uppercase px-4 py-2 rounded-sm transition-all hover:opacity-90"
              style={{ backgroundColor: "#6B8C5A", color: "#F2EDE3", letterSpacing: "0.08em" }}
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="grid md:grid-cols-2 min-h-[92vh]">
        {/* Left — text */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-20 md:py-0" style={{ backgroundColor: "#F2EDE3" }}>
          <div className="max-w-lg">
            <span
              className="text-xs font-medium tracking-widest uppercase mb-6 inline-block"
              style={{ color: "#6B8C5A", letterSpacing: "0.15em" }}
            >
              {t.hero.tag}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ color: "#1C2419", lineHeight: 1.1 }}>
              {t.hero.title}
            </h1>
            <p className="text-base leading-relaxed mb-4" style={{ color: "#4A5D42", maxWidth: "46ch" }}>
              {t.hero.description}
            </p>
            <p className="text-sm font-medium mb-10" style={{ color: "#6B8C5A" }}>
              {t.hero.note}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide rounded-sm transition-all hover:opacity-90"
                style={{ backgroundColor: "#1F2B1A", color: "#F2EDE3" }}
              >
                {t.hero.ctaPrimary}
                <ArrowRight size={16} />
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-1 text-sm font-medium tracking-wide transition-opacity hover:opacity-70"
                style={{ color: "#4A5D42" }}
              >
                {t.hero.ctaSecondary} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Right — visual */}
        <div className="relative overflow-hidden min-h-[50vh] md:min-h-0" style={{ backgroundColor: "#1F2B1A" }}>
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, #2D3B25 0%, #1A2418 40%, #0F1A0D 100%)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(107,140,90,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(107,140,90,0.12) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div
            className="absolute"
            style={{
              top: "30%", left: "40%", width: "300px", height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(107,140,90,0.25) 0%, transparent 70%)",
              transform: "translate(-50%, -50%)",
            }}
          />
          {[200, 300, 400, 500].map((size, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                top: "50%", left: "50%",
                width: `${size}px`, height: `${size}px`,
                borderRadius: "50%",
                border: "1px solid rgba(107,140,90,0.15)",
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}
          <div
            className="absolute bottom-6 right-6 text-right"
            style={{ color: "rgba(168,184,154,0.5)", fontSize: "10px", letterSpacing: "0.15em" }}
          >
            <div>GOIA v2</div>
            <div className="uppercase">AI Governance</div>
          </div>
        </div>
      </section>

      {/* ── EL PROBLEMA ────────────────────────────────────────────────── */}
      <section id="problem" className="py-24 md:py-32" style={{ backgroundColor: "#FAFAF7" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-[1fr,2fr] gap-16 items-start">
            {/* Left — heading + lead */}
            <div className="md:sticky md:top-24">
              <h2 className="text-3xl font-bold mb-5" style={{ color: "#1C2419" }}>
                {t.problem.title}
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "#6B8C5A" }}>
                {t.problem.lead}
              </p>
            </div>

            {/* Right — narrative tensions */}
            <div className="space-y-0" style={{ borderTop: "1px solid #E4DDD2" }}>
              {t.problem.tensions.map((tension, i) => (
                <div
                  key={i}
                  className="py-8"
                  style={{ borderBottom: "1px solid #E4DDD2" }}
                >
                  <p
                    className="text-xs font-mono tracking-widest uppercase mb-3"
                    style={{ color: "#6B8C5A" }}
                  >
                    {String(i + 1).padStart(2, "0")} — {tension.concept}
                  </p>
                  <p className="text-base leading-relaxed" style={{ color: "#3A4A35" }}>
                    {tension.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CÓMO FUNCIONA ─────────────────────────────────────────────── */}
      <section id="how" className="py-24 md:py-32 scroll-mt-14" style={{ backgroundColor: "#F2EDE3" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-3xl font-bold mb-5" style={{ color: "#1C2419" }}>
              {t.how.title}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "#4A5D42" }}>
              {t.how.description}
            </p>
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: "#D5CFC4" }}>
            {t.how.steps.map((step, i) => (
              <li key={i} className="p-8 flex flex-col gap-4" style={{ backgroundColor: "#F2EDE3" }}>
                <span className="text-xs font-mono tracking-widest" style={{ color: "#6B8C5A" }}>
                  {step.number}
                  {i < t.how.steps.length - 1 && <span aria-hidden="true"> →</span>}
                </span>
                <h3 className="text-lg font-semibold" style={{ color: "#1C2419" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#4A5D42", flex: 1 }}>
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── DÓNDE SE HA USADO ─────────────────────────────────────────── */}
      {/* TODO: confirmar permiso para nombrar a cada organización.
          Por ahora se describen solo por tipo, sin nombres (este código es público). */}
      <section id="usage" className="py-24 md:py-32 scroll-mt-14" style={{ backgroundColor: "#FAFAF7" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <h2 className="text-3xl font-bold mb-5" style={{ color: "#1C2419" }}>
              {t.usage.title}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "#4A5D42" }}>
              {t.usage.description}
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.usage.cases.map((c, i) => (
              <li
                key={i}
                className="p-8 rounded-sm border"
                style={{ backgroundColor: "#FFFFFF", borderColor: "#E4DDD2" }}
              >
                <p className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: "#6B8C5A" }}>
                  {c.tag}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#3A4A35" }}>
                  {c.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── POR QUÉ IMPORTA ────────────────────────────────────────────── */}
      <section id="why" className="grid md:grid-cols-2 min-h-[60vh]" style={{ backgroundColor: "#0F1A0D" }}>
        {/* Left — abstract visual */}
        <div className="relative overflow-hidden min-h-[40vh] md:min-h-0">
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse at center, #2D3B25 0%, #0F1A0D 70%)" }}
          />
          {[60, 100, 140, 180, 220, 260, 300].map((size, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                top: "50%", left: "50%",
                width: `${size}px`, height: `${size}px`,
                borderRadius: "50%",
                border: `1px solid rgba(107,140,90,${0.35 - i * 0.04})`,
                transform: `translate(-50%, -50%) rotate(${i * 22}deg)`,
              }}
            />
          ))}
          <div
            className="absolute inset-0 flex items-end p-8"
            style={{ background: "linear-gradient(to top, rgba(15,26,13,0.8) 0%, transparent 60%)" }}
          >
            <span
              className="text-xs uppercase tracking-widest"
              style={{ color: "rgba(168,184,154,0.5)", letterSpacing: "0.2em" }}
            >
              AI · Society · Governance
            </span>
          </div>
        </div>

        {/* Right — text only, no stats */}
        <div className="flex flex-col justify-center px-10 md:px-16 py-20 md:py-0">
          <h2 className="text-3xl font-bold mb-6" style={{ color: "#E8E2D6" }}>
            {t.whyItMatters.title}
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "#A8B89A" }}>
            {t.whyItMatters.description}
          </p>
        </div>
      </section>

      {/* ── HOJA DE RUTA ───────────────────────────────────────────────── */}
      <section id="roadmap" className="py-24 md:py-32 scroll-mt-14" style={{ backgroundColor: "#F2EDE3" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <h2 className="text-3xl font-bold mb-5" style={{ color: "#1C2419" }}>
              {t.roadmap.title}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "#4A5D42" }}>
              {t.roadmap.description}
            </p>
          </div>

          <ol className="grid md:grid-cols-3 gap-6">
            {t.roadmap.stages.map((stage, i) => {
              const current = stage.status === "current"
              return (
                <li
                  key={i}
                  className="p-8 rounded-sm border"
                  style={{
                    backgroundColor: current ? "#1F2B1A" : "#FFFFFF",
                    borderColor: current ? "#1F2B1A" : "#E4DDD2",
                  }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: current ? "#6B8C5A" : stage.status === "upcoming" ? "rgba(107,140,90,0.5)" : "transparent",
                        border: "1px solid #6B8C5A",
                      }}
                    />
                    <span className="text-xs font-mono tracking-widest uppercase" style={{ color: current ? "#A8B89A" : "#6B8C5A" }}>
                      {stage.label}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3" style={{ color: current ? "#E8E2D6" : "#1C2419" }}>
                    {stage.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: current ? "#A8B89A" : "#4A5D42" }}>
                    {stage.description}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* ── COMPONENTES ABIERTOS ───────────────────────────────────────── */}
      {/* TODO: definir qué componentes se publicarán y con qué licencia (no afirmar ninguna licencia hasta decidirlo). */}
      <section id="open" className="py-20 md:py-24 scroll-mt-14" style={{ backgroundColor: "#FAFAF7" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-[1fr,2fr] gap-6 md:gap-16 items-start">
            <h2 className="text-3xl font-bold" style={{ color: "#1C2419" }}>
              {t.openness.title}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "#4A5D42" }}>
              {t.openness.description}
            </p>
          </div>
        </div>
      </section>

      {/* ── EQUIPO Y CONTACTO ──────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32 scroll-mt-14" style={{ backgroundColor: "#2D3B25" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-6" style={{ color: "#E8E2D6" }}>
              {t.contact.title}
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: "#C8D8BC" }}>
              {t.contact.builtBy}{" "}
              <a
                href="https://diversa.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
                style={{ color: "#E8E2D6" }}
              >
                {t.contact.builtByOrg}
              </a>
              {t.contact.builtBySuffix}
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: "#A8B89A" }}>
              {t.contact.body}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium tracking-wide rounded-sm transition-all hover:opacity-90 break-all"
              style={{ backgroundColor: "#6B8C5A", color: "#F2EDE3" }}
            >
              <span className="sr-only">{t.contact.emailLabel}: </span>
              {CONTACT_EMAIL}
              <ArrowRight size={16} className="flex-shrink-0" />
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer style={{ backgroundColor: "#1F2B1A" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-10"
            style={{ borderBottom: "1px solid rgba(107,140,90,0.2)" }}
          >
            <div>
              <div
                className="text-sm font-semibold tracking-widest uppercase mb-1"
                style={{ color: "#E8E2D6", letterSpacing: "0.2em" }}
              >
                GOIA
              </div>
              <div className="text-xs" style={{ color: "#7A9469" }}>
                {t.footer.tagline}
              </div>
            </div>
          </div>
          <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: "rgba(122,148,105,0.5)" }}>
              {t.footer.copy}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://diversa.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs transition-opacity hover:opacity-100"
                style={{ color: "rgba(122,148,105,0.6)" }}
              >
                {t.footer.credit}
              </a>
              <Link
                href={homeHref[otherLang[lang]]}
                hrefLang={otherLang[lang]}
                className="text-xs font-medium tracking-wider uppercase px-3 py-1 rounded-sm transition-colors hover:opacity-80"
                style={{ color: "#7A9469", border: "1px solid rgba(107,140,90,0.25)" }}
              >
                {t.nav.switchLangLabel}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
