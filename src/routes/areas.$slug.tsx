import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { AnimateIn } from "@/components/site/animate-in";
import { PageHeader } from "@/components/site/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pageHeroImages } from "@/lib/page-hero-images";
import { buildPageHead, createBreadcrumbSchema, createServiceSchema } from "@/lib/seo";
import { practiceAreas } from "@/lib/site-data";

export const Route = createFileRoute("/areas/$slug")({
  loader: ({ params }) => {
    const area = practiceAreas.find((a) => a.slug === params.slug);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};

    const { area } = loaderData;

    return buildPageHead({
      title: area.name,
      description: `${area.short} Advogados especializados em ${area.name.toLowerCase()} em Porto Alegre e em todo o Brasil.`,
      path: `/areas/${area.slug}`,
      jsonLd: [
        createBreadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Áreas de Atuação", path: "/areas" },
          { name: area.name, path: `/areas/${area.slug}` },
        ]),
        createServiceSchema(area),
      ],
    });
  },
  component: AreaPage,
  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="font-serif text-3xl text-navy">Área não encontrada</h1>
      <Link to="/areas" className="mt-6 inline-block text-navy underline">
        Voltar
      </Link>
    </div>
  ),
});

function AreaPage() {
  const { area } = Route.useLoaderData();
  const Icon = area.icon;

  return (
    <>
      <PageHeader
        image={pageHeroImages.areas}
        eyebrow="Área de atuação"
        title={area.name}
        description={area.description}
        breadcrumbs={[
          { label: "Início", to: "/" },
          { label: "Áreas", to: "/areas" },
          { label: area.name },
        ]}
      />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            <AnimateIn variant="fade-up">
              <div>
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="grid h-12 w-12 place-items-center rounded-sm bg-navy text-gold"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-navy">Casos que atendemos</h2>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {area.cases.map((c: string, index: number) => (
                    <AnimateIn key={c} variant="fade-up" delay={(index % 2) * 80}>
                      <li className="flex gap-3 rounded-sm border border-border bg-card p-4 text-sm text-foreground">
                        <Check aria-hidden className="h-5 w-5 shrink-0 text-gold" />
                        {c}
                      </li>
                    </AnimateIn>
                  ))}
                </ul>
              </div>
            </AnimateIn>

            <AnimateIn variant="fade-up" delay={120}>
              <div>
                <h2 className="font-serif text-2xl font-bold text-navy">Perguntas frequentes</h2>
                <Accordion type="single" collapsible className="mt-6">
                  {area.faq.map((f: { q: string; a: string }, i: number) => (
                    <AccordionItem key={i} value={`q-${i}`}>
                      <AccordionTrigger className="text-left font-medium text-navy">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </AnimateIn>
          </div>

          <AnimateIn variant="fade-left" delay={160}>
            <aside className="self-start rounded-sm border-l-2 border-gold bg-secondary p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-navy/70">
                Atendimento
              </p>
              <h3 className="mt-3 font-serif text-xl font-bold text-navy">
                Fale com um especialista
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Receba uma análise inicial confidencial do seu caso em {area.name.toLowerCase()}.
              </p>
              <Link
                to="/contato"
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
              >
                Agendar consulta <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
