import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AnimateIn } from "@/components/site/animate-in";

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/70"
            aria-hidden
          />
        </>
      )}

      <div className="container-x relative z-10 py-20 md:py-28">
        {breadcrumbs && (
          <AnimateIn immediate variant="fade-in" delay={0}>
            <nav aria-label="Navegação estrutural">
              <ol className="mb-6 flex flex-wrap items-center gap-1 text-xs text-white/80">
                {breadcrumbs.map((breadcrumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;

                  return (
                    <li key={breadcrumb.label} className="flex items-center gap-1">
                      {breadcrumb.to ? (
                        <Link to={breadcrumb.to} className="hover:text-gold">
                          {breadcrumb.label}
                        </Link>
                      ) : (
                        <span aria-current="page" className="text-white/90">
                          {breadcrumb.label}
                        </span>
                      )}
                      {!isLast && <ChevronRight aria-hidden className="h-3 w-3" />}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </AnimateIn>
        )}
        {eyebrow && (
          <AnimateIn immediate variant="fade-up" delay={80}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              {eyebrow}
            </p>
          </AnimateIn>
        )}
        <AnimateIn immediate variant="fade-up" delay={160}>
          <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {title}
          </h1>
        </AnimateIn>
        {description && (
          <AnimateIn immediate variant="fade-up" delay={240}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              {description}
            </p>
          </AnimateIn>
        )}
      </div>
    </section>
  );
}
