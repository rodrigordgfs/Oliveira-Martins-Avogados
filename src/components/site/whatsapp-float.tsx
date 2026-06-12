import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppFloat() {
  return (
    <a
      href={`${siteConfig.whatsappUrl}?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp (abre em nova aba)"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-black/20 transition-all hover:shadow-black/30 motion-reduce:transition-none motion-reduce:hover:scale-100 hover:scale-110"
    >
      <MessageCircle aria-hidden className="h-6 w-6" />
    </a>
  );
}
