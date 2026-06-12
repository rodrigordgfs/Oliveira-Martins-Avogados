import { createFileRoute, Link } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { AnimateIn } from "@/components/site/animate-in";
import { PageHeader } from "@/components/site/page-header";
import { pageHeroImages } from "@/lib/page-hero-images";
import { absoluteUrl } from "@/lib/site-config";
import { buildPageHead } from "@/lib/seo";
import { team } from "@/lib/site-data";

export const Route = createFileRoute("/sobre")({
  head: () =>
    buildPageHead({
      title: "Sobre o Escritório",
      description:
        "Conheça a história, missão e equipe do Oliveira & Martins Advogados Associados. Mais de 20 anos de tradição em excelência jurídica em Porto Alegre.",
      path: "/sobre",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "Sobre — Oliveira & Martins Advogados",
        url: absoluteUrl("/sobre"),
        description: "História, missão e equipe do Oliveira & Martins Advogados Associados.",
      },
    }),
  component: SobrePage,
});

const pillars = [
  {
    t: "Missão",
    d: "Oferecer soluções jurídicas estratégicas, com excelência técnica, ética e foco no resultado para nossos clientes.",
  },
  {
    t: "Visão",
    d: "Ser referência nacional em advocacia consultiva e contenciosa, reconhecida pela inovação e proximidade.",
  },
  {
    t: "Valores",
    d: "Ética, transparência, comprometimento, sigilo profissional, inovação e respeito ao ser humano.",
  },
] as const;

function SobrePage() {
  return (
    <>
      <PageHeader
        image={pageHeroImages.sobre}
        eyebrow="Nossa essência"
        title="Tradição, técnica e visão de futuro"
        description="Fundado em 2004, o Oliveira & Martins nasceu da união de juristas comprometidos com a defesa intransigente dos direitos de seus clientes."
        breadcrumbs={[{ label: "Início", to: "/" }, { label: "Sobre" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <AnimateIn variant="fade-up">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-navy/70">
                Nossa história
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-navy">
                Duas décadas ao lado de quem mais precisa
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  O Oliveira & Martins Advogados Associados foi fundado em Porto Alegre com a missão
                  de oferecer um atendimento jurídico que une rigor técnico, ética e proximidade com
                  o cliente.
                </p>
                <p>
                  Ao longo de mais de 20 anos, conduzimos mais de 12.000 processos para pessoas
                  físicas, empresas, instituições financeiras e órgãos públicos, sempre com
                  discrição e excelência.
                </p>
                <p>
                  Hoje, contamos com uma equipe multidisciplinar e atendemos em todo o Brasil, com
                  escritórios parceiros nas principais capitais e atendimento remoto seguro.
                </p>
              </div>
            </div>
          </AnimateIn>
          <div className="grid content-start gap-6">
            {pillars.map((b, index) => (
              <AnimateIn key={b.t} variant="fade-up" delay={index * 100}>
                <div className="rounded-sm border-l-2 border-gold bg-secondary p-6">
                  <h3 className="font-serif text-xl font-semibold text-navy">{b.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="container-x">
          <AnimateIn variant="fade-up">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-navy/70">
                Nossa equipe
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-navy md:text-4xl">
                Profissionais que fazem a diferença
              </h2>
            </div>
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, index) => (
              <AnimateIn key={m.name} variant="fade-up" delay={(index % 4) * 80}>
                <div className="group rounded-sm border border-border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-navy font-serif text-2xl font-bold text-gold">
                    {m.initials}
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-navy">{m.name}</h3>
                  <p className="text-xs uppercase tracking-wider text-gold">{m.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{m.specialties}</p>
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="mt-4 inline-grid h-9 w-9 place-items-center rounded-full border border-border text-navy transition-colors hover:bg-navy hover:text-gold"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x text-center">
          <AnimateIn variant="scale-in">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center rounded-sm bg-navy px-7 py-3.5 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90"
            >
              Fale com a equipe
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
