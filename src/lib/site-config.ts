export const siteConfig = {
  name: "Oliveira & Martins Advogados Associados",
  shortName: "Oliveira & Martins",
  tagline: "Excelência jurídica para proteger seus direitos.",
  description:
    "Há mais de 20 anos oferecendo soluções jurídicas estratégicas em Direito Civil, Trabalhista, Empresarial, Previdenciário, Imobiliário e de Família em Porto Alegre e em todo o Brasil.",
  url:
    (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ??
    "https://oliveiraemartins.adv.br",
  locale: "pt_BR",
  language: "pt-BR",
  defaultOgImage: "/og-image.jpg",
  email: "contato@oliveiraemartins.adv.br",
  phone: "+555133330000",
  phoneDisplay: "(51) 3333-0000",
  whatsapp: "+5551999990000",
  whatsappDisplay: "(51) 99999-0000",
  whatsappUrl: "https://wa.me/5551999990000",
  founded: 2004,
  oab: "OAB/RS",
  address: {
    streetAddress: "Av. Carlos Gomes, 700",
    neighborhood: "Bela Vista",
    addressLocality: "Porto Alegre",
    addressRegion: "RS",
    postalCode: "90480-000",
    addressCountry: "BR",
  },
  openingHours: "Mo-Fr 08:00-18:00",
  geo: {
    latitude: -30.0277,
    longitude: -51.2287,
  },
  social: {
    linkedin: "https://www.linkedin.com/company/oliveira-martins-advogados",
  },
} as const;

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath}`;
}

export const publicRoutes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/sobre", changefreq: "monthly", priority: "0.8" },
  { path: "/areas", changefreq: "monthly", priority: "0.9" },
  { path: "/areas/civil", changefreq: "monthly", priority: "0.8" },
  { path: "/areas/trabalhista", changefreq: "monthly", priority: "0.8" },
  { path: "/areas/empresarial", changefreq: "monthly", priority: "0.8" },
  { path: "/areas/previdenciario", changefreq: "monthly", priority: "0.8" },
  { path: "/areas/imobiliario", changefreq: "monthly", priority: "0.8" },
  { path: "/areas/familia", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.7" },
  { path: "/faq", changefreq: "monthly", priority: "0.7" },
  { path: "/contato", changefreq: "monthly", priority: "0.8" },
] as const;
