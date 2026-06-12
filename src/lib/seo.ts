import { absoluteUrl, siteConfig } from "@/lib/site-config";

type JsonLd = Record<string, unknown>;

export type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  ogImage?: string;
  jsonLd?: JsonLd | JsonLd[];
  noindex?: boolean;
};

export function buildPageHead(options: PageSeoOptions) {
  const url = absoluteUrl(options.path);
  const imageUrl = absoluteUrl(options.ogImage ?? siteConfig.defaultOgImage);
  const title = options.title.includes(siteConfig.shortName)
    ? options.title
    : `${options.title} — ${siteConfig.shortName}`;

  const meta: Array<Record<string, unknown>> = [
    { title },
    { name: "description", content: options.description },
    {
      name: "robots",
      content: options.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    },
    { name: "author", content: siteConfig.name },
    { name: "language", content: siteConfig.language },
    { property: "og:title", content: title },
    { property: "og:description", content: options.description },
    { property: "og:url", content: url },
    { property: "og:type", content: options.ogType ?? "website" },
    { property: "og:site_name", content: siteConfig.name },
    { property: "og:locale", content: siteConfig.locale },
    { property: "og:image", content: imageUrl },
    { property: "og:image:secure_url", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: siteConfig.name },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: options.description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: siteConfig.name },
  ];

  if (options.jsonLd) {
    const schemas = Array.isArray(options.jsonLd) ? options.jsonLd : [options.jsonLd];
    for (const schema of schemas) {
      meta.push({ "script:ld+json": schema });
    }
  }

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

export function buildRootHead() {
  return buildPageHead({
    title: siteConfig.name,
    description: siteConfig.description,
    path: "/",
  });
}

export function createLegalServiceSchema(): JsonLd {
  const { address } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    foundingDate: String(siteConfig.founded),
    image: absoluteUrl(siteConfig.defaultOgImage),
    logo: absoluteUrl("/favicon-512.png"),
    priceRange: "$$",
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      addressRegion: address.addressRegion,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [siteConfig.social.linkedin],
  };
}

export function createWebSiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function createBreadcrumbSchema(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function createServiceSchema(area: { name: string; short: string; slug: string }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.name,
    description: area.short,
    url: absoluteUrl(`/areas/${area.slug}`),
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
  };
}

export function createFaqPageSchema(
  groups: Array<{ items: Array<{ q: string; a: string }> }>,
): JsonLd {
  const questions = groups.flatMap((group) => group.items);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function createContactPageSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contato — ${siteConfig.name}`,
    url: absoluteUrl("/contato"),
    description: "Entre em contato com o Oliveira & Martins Advogados Associados.",
    mainEntity: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}
