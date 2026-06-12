import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Quote } from "lucide-react";
import heroImg from "@/assets/hero-law.jpg";
import { AnimateIn } from "@/components/site/animate-in";
import { HeroBackground } from "@/components/site/hero-background";
import { StatsSection } from "@/components/site/stats-section";
import { practiceAreas, differentials, testimonials } from "@/lib/site-data";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "Oliveira & Martins Advogados Associados — Excelência Jurídica",
      description:
        "Há mais de 20 anos oferecendo soluções jurídicas estratégicas para pessoas e empresas em todo o Brasil. Atendimento em Porto Alegre e online.",
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <HeroBackground />
        <div className="container-x relative z-10 grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <AnimateIn immediate variant="fade-up" delay={0}>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                <span aria-hidden className="gold-rule" /> Desde 2004
              </p>
            </AnimateIn>
            <AnimateIn immediate variant="fade-up" delay={100}>
              <h1 className="font-serif text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl">
                Excelência Jurídica para Proteger seus Direitos
              </h1>
            </AnimateIn>
            <AnimateIn immediate variant="fade-up" delay={200}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
                Há mais de 20 anos oferecendo soluções jurídicas estratégicas para pessoas e
                empresas em todo o Brasil.
              </p>
            </AnimateIn>
            <AnimateIn immediate variant="fade-up" delay={300}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-navy transition-all hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:scale-100 hover:scale-[1.02]"
                >
                  Agendar Consulta <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
                <a
                  href="https://wa.me/5551999990000"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Falar no WhatsApp (abre em nova aba)"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                >
                  <MessageCircle aria-hidden className="h-4 w-4" /> Falar no WhatsApp
                </a>
              </div>
            </AnimateIn>
          </div>

          <AnimateIn immediate variant="fade-left" delay={200}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-sm border border-gold/30" aria-hidden />
              <img
                src={heroImg}
                alt="Escritório de advocacia moderno"
                width={1024}
                height={1024}
                className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-2xl"
              />
            </div>
          </AnimateIn>
        </div>
      </section>

      <StatsSection />

      {/* Areas */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <AnimateIn variant="fade-up">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-navy">
                <span aria-hidden className="gold-rule" /> Áreas de Atuação
              </p>
              <h2 className="font-serif text-3xl font-bold text-navy md:text-4xl">
                Expertise jurídica em múltiplas frentes
              </h2>
              <p className="mt-4 text-muted-foreground">
                Atendimento integrado por equipes especializadas em cada área do Direito.
              </p>
            </div>
          </AnimateIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <AnimateIn key={area.slug} variant="fade-up" delay={(index % 3) * 100}>
                  <Link
                    to="/areas/$slug"
                    params={{ slug: area.slug }}
                    className="group relative flex h-full flex-col rounded-sm border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <span
                      aria-hidden
                      className="grid h-12 w-12 place-items-center rounded-sm bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-6 font-serif text-xl font-semibold text-navy">{area.name}</h3>
                    <p className="mt-3 flex-1 text-sm text-muted-foreground">{area.short}</p>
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
        </div>
      </section>

      {/* Differentials */}
      <section className="bg-navy py-20 text-navy-foreground md:py-28">
        <div className="container-x">
          <AnimateIn variant="fade-up">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                <span aria-hidden className="gold-rule" /> Diferenciais
              </p>
              <h2 className="font-serif text-3xl font-bold md:text-4xl">
                Por que escolher nosso escritório
              </h2>
            </div>
          </AnimateIn>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {differentials.map((d, index) => (
              <AnimateIn key={d.title} variant="fade-up" delay={(index % 3) * 80}>
                <div className="h-full bg-navy p-8">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="grid h-8 w-8 place-items-center rounded-full bg-gold/15 text-gold"
                    >
                      <Check className="h-4 w-4" />
                    </span>
                    <h3 className="font-serif text-lg font-semibold">{d.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/85">{d.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <AnimateIn variant="fade-up">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-navy">
                <span aria-hidden className="gold-rule" /> Depoimentos
              </p>
              <h2 className="font-serif text-3xl font-bold text-navy md:text-4xl">
                O que dizem nossos clientes
              </h2>
            </div>
          </AnimateIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, index) => (
              <AnimateIn key={t.name} variant="fade-up" delay={index * 120}>
                <figure className="relative h-full rounded-sm border border-border bg-card p-8">
                  <Quote aria-hidden className="absolute right-6 top-6 h-8 w-8 text-gold/30" />
                  <blockquote className="text-base leading-relaxed text-foreground/90">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-navy font-serif text-sm font-bold text-gold">
                      {t.name[0]}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-navy">{t.name}</span>
                      <span className="block text-xs text-muted-foreground">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-20 md:py-24">
        <div className="container-x">
          <AnimateIn variant="scale-in">
            <div className="relative overflow-hidden rounded-sm bg-navy px-8 py-16 text-center text-navy-foreground md:px-16">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <h2 className="font-serif text-3xl font-bold md:text-4xl">
                Precisa de orientação jurídica?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/85">
                Nossa equipe está pronta para ouvir o seu caso com a discrição e a estratégia que
                ele merece.
              </p>
              <Link
                to="/contato"
                className="mt-8 inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-navy transition-all motion-reduce:transition-none motion-reduce:hover:scale-100 hover:scale-[1.02]"
              >
                Agende uma Consulta <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
