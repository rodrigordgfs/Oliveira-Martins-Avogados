import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { AnimateIn } from "@/components/site/animate-in";
import { PageHeader } from "@/components/site/page-header";
import { pageHeroImages } from "@/lib/page-hero-images";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { buildPageHead } from "@/lib/seo";
import { articles, articleCategories } from "@/lib/site-data";

export const Route = createFileRoute("/blog")({
  head: () =>
    buildPageHead({
      title: "Blog Jurídico",
      description:
        "Artigos, notícias e atualizações legislativas comentadas pelos advogados do Oliveira & Martins. Direito Civil, Trabalhista, Empresarial e mais.",
      path: "/blog",
      ogType: "website",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Blog Jurídico — Oliveira & Martins",
        url: absoluteUrl("/blog"),
        description: "Análises e atualizações sobre o Direito brasileiro.",
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
    }),
  component: BlogPage,
});

function BlogPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Todos");

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = cat === "Todos" || a.category === cat;
      const matchQ = !query || (a.title + a.excerpt).toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [query, cat]);

  return (
    <>
      <PageHeader
        image={pageHeroImages.blog}
        eyebrow="Conhecimento"
        title="Blog Jurídico"
        description="Análises, comentários e atualizações sobre o que importa no Direito brasileiro."
        breadcrumbs={[{ label: "Início", to: "/" }, { label: "Blog" }]}
      />

      <section className="py-12">
        <AnimateIn variant="fade-up">
          <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <label htmlFor="blog-search" className="sr-only">
                Pesquisar artigos
              </label>
              <Search
                aria-hidden
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="blog-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar artigos..."
                type="search"
                className="w-full rounded-sm border border-input bg-background py-3 pl-10 pr-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
              {articleCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={
                    "rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors " +
                    (cat === c
                      ? "border-navy bg-navy text-navy-foreground"
                      : "border-border text-foreground/70 hover:border-navy")
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </AnimateIn>
      </section>

      <section className="pb-24">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a, index) => (
            <AnimateIn key={a.slug} variant="fade-up" delay={(index % 3) * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy via-navy to-navy/80">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 20% 20%, var(--gold) 0, transparent 50%)",
                    }}
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <time className="text-xs uppercase tracking-wider text-muted-foreground">
                    {a.date}
                  </time>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-navy group-hover:text-navy/80">
                    {a.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{a.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-navy">
                    Ler artigo{" "}
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </span>
                </div>
              </article>
            </AnimateIn>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground" role="status">
              Nenhum artigo encontrado.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
