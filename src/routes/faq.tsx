import { createFileRoute } from "@tanstack/react-router";
import { AnimateIn } from "@/components/site/animate-in";
import { PageHeader } from "@/components/site/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pageHeroImages } from "@/lib/page-hero-images";
import { buildPageHead, createFaqPageSchema } from "@/lib/seo";
import { faqs } from "@/lib/site-data";

export const Route = createFileRoute("/faq")({
  head: () =>
    buildPageHead({
      title: "Perguntas Frequentes",
      description:
        "Tire suas dúvidas sobre atendimento, honorários, processos e consultas jurídicas no Oliveira & Martins Advogados Associados.",
      path: "/faq",
      jsonLd: createFaqPageSchema(faqs),
    }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHeader
        image={pageHeroImages.faq}
        eyebrow="Tire suas dúvidas"
        title="Perguntas Frequentes"
        description="As respostas para as principais dúvidas que recebemos. Para o seu caso específico, entre em contato."
        breadcrumbs={[{ label: "Início", to: "/" }, { label: "FAQ" }]}
      />

      <section className="py-20" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="sr-only">
          Perguntas frequentes por categoria
        </h2>
        <div className="container-x grid gap-12 lg:grid-cols-3">
          {faqs.map((group, index) => (
            <AnimateIn key={group.category} variant="fade-up" delay={index * 120}>
              <div>
                <h3 className="font-serif text-2xl font-bold text-navy">{group.category}</h3>
                <span aria-hidden className="mt-2 inline-block h-px w-10 bg-gold" />
                <Accordion type="single" collapsible className="mt-6">
                  {group.items.map((f, i) => (
                    <AccordionItem key={i} value={`${group.category}-${i}`}>
                      <AccordionTrigger className="text-left font-medium text-navy">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>
    </>
  );
}
