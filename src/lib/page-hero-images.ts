import heroAreas from "@/assets/hero-areas.jpg";
import heroBlog from "@/assets/hero-blog.jpg";
import heroContato from "@/assets/hero-contato.jpg";
import heroFaq from "@/assets/hero-faq.jpg";
import heroSobre from "@/assets/hero-sobre.jpg";

export const pageHeroImages = {
  sobre: heroSobre,
  contato: heroContato,
  blog: heroBlog,
  faq: heroFaq,
  areas: heroAreas,
} as const;
