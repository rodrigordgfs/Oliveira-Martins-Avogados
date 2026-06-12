import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AnimateIn } from "@/components/site/animate-in";
import { PageHeader } from "@/components/site/page-header";
import { pageHeroImages } from "@/lib/page-hero-images";
import { buildPageHead, createBreadcrumbSchema } from "@/lib/seo";
import { practiceAreas } from "@/lib/site-data";

export const Route = createFileRoute("/areas/")({
  head: () =>
    buildPageHead({
      title: "Áreas de Atuação",
      description:
        "Conheça as áreas de atuação do Oliveira & Martins: Direito Civil, Trabalhista, Empresarial, Previdenciário, Imobiliário e de Família.",
      path: "/areas",
      jsonLd: createBreadcrumbSchema([
        { name: "Início", path: "/" },
        { name: "Áreas de Atuação", path: "/areas" },
      ]),
    }),
  component: AreasIndex,
});

function AreasIndex() {
  return (
    <>
      <PageHeader
        image={pageHeroImages.areas}
        eyebrow="O que fazemos"
        title="Áreas de Atuação"
        description="Equipes especializadas em cada ramo do Direito, prontas para conduzir o seu caso com técnica e estratégia."
        breadcrumbs={[{ label: "Início", to: "/" }, { label: "Áreas de Atuação" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((a, index) => {
            const Icon = a.icon;
            return (
              <AnimateIn key={a.slug} variant="fade-up" delay={(index % 3) * 100}>
                <Link
                  to="/areas/$slug"
                  params={{ slug: a.slug }}
                  className="group flex h-full flex-col rounded-sm border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span
                    aria-hidden
                    className="grid h-12 w-12 place-items-center rounded-sm bg-navy text-gold group-hover:bg-gold group-hover:text-navy"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-serif text-xl font-semibold text-navy">{a.name}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{a.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-navy">
                    Saiba mais{" "}
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </span>
                </Link>
              </AnimateIn>
            );
          })}
        </div>
      </section>
    </>
  );
}
