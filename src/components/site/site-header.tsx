import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/areas", label: "Áreas de Atuação" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/contato", label: "Contato" },
] as const;

const navLinkClassName =
  "relative text-sm font-medium transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    requestAnimationFrame(() => {
      mobileNavRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    });

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 motion-reduce:transition-none",
        scrolled
          ? "border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
          : "bg-background",
      )}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 group">
          <span
            aria-hidden
            className="grid h-10 w-10 place-items-center rounded-sm bg-navy text-gold transition-colors group-hover:bg-navy/90"
          >
            <Scale className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-bold text-navy">Oliveira & Martins</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Advogados Associados
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{
                className: "text-navy after:scale-x-100",
                "aria-current": "page",
              }}
              inactiveProps={{ className: "text-foreground/80 hover:text-navy" }}
              className={navLinkClassName}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contato"
            className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-2.5 text-sm font-medium text-navy-foreground transition-all hover:bg-navy/90 hover:shadow-lg motion-reduce:transition-none"
          >
            Agendar Consulta
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="lg:hidden grid h-10 w-10 place-items-center rounded-sm text-navy hover:bg-secondary"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          ref={mobileNavRef}
          aria-label="Menu principal"
          className="lg:hidden border-t border-border bg-background motion-reduce:animate-none"
        >
          <div className="container-x flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{
                  className: "bg-secondary text-navy",
                  "aria-current": "page",
                }}
                className="rounded-sm px-3 py-3 text-sm font-medium text-foreground/80 hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contato"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center rounded-sm bg-navy px-5 py-3 text-sm font-medium text-navy-foreground"
            >
              Agendar Consulta
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
