import { Link } from "@tanstack/react-router";
import { Scale, MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const { address } = siteConfig;

  return (
    <footer className="bg-navy text-navy-foreground">
      <h2 className="sr-only">Rodapé</h2>
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center rounded-sm bg-gold text-navy"
            >
              <Scale className="h-5 w-5" />
            </span>
            <span className="font-serif text-lg font-bold">Oliveira & Martins</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/85">
            Excelência jurídica para proteger os seus direitos. Há mais de 20 anos ao lado de
            pessoas e empresas em todo o Brasil.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h3 className="font-serif text-base text-gold">Navegação</h3>
          <span aria-hidden className="mt-2 inline-block h-px w-10 bg-gold/60" />
          <ul className="mt-5 space-y-3 text-sm text-white/90">
            <li>
              <Link to="/sobre" className="hover:text-gold">
                Sobre
              </Link>
            </li>
            <li>
              <Link to="/areas" className="hover:text-gold">
                Áreas de Atuação
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-gold">
                Blog Jurídico
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-gold">
                Perguntas Frequentes
              </Link>
            </li>
            <li>
              <Link to="/contato" className="hover:text-gold">
                Contato
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-serif text-base text-gold">Contato</h3>
          <span aria-hidden className="mt-2 inline-block h-px w-10 bg-gold/60" />
          <ul className="mt-5 space-y-4 text-sm text-white/90">
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <address className="not-italic">
                {address.streetAddress}
                <br />
                {address.neighborhood} — {address.addressLocality}, {address.addressRegion}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-gold">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>Seg a Sex · 08h às 18h</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-base text-gold">Atendimento</h3>
          <span aria-hidden className="mt-2 inline-block h-px w-10 bg-gold/60" />
          <p className="mt-5 text-sm text-white/85">
            Agende uma consulta confidencial com nossa equipe especializada.
          </p>
          <Link
            to="/contato"
            className="mt-5 inline-flex items-center justify-center rounded-sm border border-gold/60 px-5 py-2.5 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-navy"
          >
            Agendar Consulta
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/80 md:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </span>
          <span>{siteConfig.oab} — Em conformidade com o Provimento 205/2021 do CFOAB</span>
        </div>
      </div>
    </footer>
  );
}
