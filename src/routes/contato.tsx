import { createFileRoute } from "@tanstack/react-router";
import { useId, useState } from "react";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Check } from "lucide-react";
import { AnimateIn } from "@/components/site/animate-in";
import { PageHeader } from "@/components/site/page-header";
import { pageHeroImages } from "@/lib/page-hero-images";
import { siteConfig } from "@/lib/site-config";
import { buildPageHead, createContactPageSchema } from "@/lib/seo";

export const Route = createFileRoute("/contato")({
  head: () =>
    buildPageHead({
      title: "Contato",
      description:
        "Fale com a equipe do Oliveira & Martins Advogados. Atendimento confidencial em Porto Alegre, por telefone, WhatsApp ou formulário online.",
      path: "/contato",
      jsonLd: createContactPageSchema(),
    }),
  component: ContatoPage,
});

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  telefone: z.string().trim().min(8, "Telefone inválido").max(20),
  email: z.string().trim().email("E-mail inválido").max(160),
  assunto: z.string().trim().min(2, "Informe o assunto").max(120),
  mensagem: z.string().trim().min(10, "Descreva sua mensagem").max(1500),
});

const fieldOrder = ["nome", "telefone", "email", "assunto", "mensagem"] as const;

function ContatoPage() {
  const formId = useId();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const result = schema.safeParse(data);

    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        nextErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(nextErrors);

      const firstInvalidField = fieldOrder.find((field) => nextErrors[field]);
      if (firstInvalidField) {
        requestAnimationFrame(() => {
          form.querySelector<HTMLElement>(`#${formId}-${firstInvalidField}`)?.focus();
        });
      }
      return;
    }

    setErrors({});
    setSent(true);
  }

  return (
    <>
      <PageHeader
        image={pageHeroImages.contato}
        eyebrow="Fale conosco"
        title="Vamos conversar sobre o seu caso"
        description="Atendimento confidencial, sem compromisso. Responderemos em até 1 dia útil."
        breadcrumbs={[{ label: "Início", to: "/" }, { label: "Contato" }]}
      />

      <section className="py-20" aria-labelledby="contact-form-heading">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <AnimateIn variant="fade-up" className="lg:col-span-3">
            <div>
              <h2 id="contact-form-heading" className="font-serif text-2xl font-bold text-navy">
                Envie sua mensagem
              </h2>
              <span aria-hidden className="mt-2 inline-block h-px w-10 bg-gold" />

              {sent ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-sm border border-gold/40 bg-gold/10 p-8 text-center"
                >
                  <span
                    aria-hidden
                    className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold text-navy"
                  >
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                    Mensagem enviada
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Em breve entraremos em contato.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  className="mt-8 grid gap-5"
                  noValidate
                  aria-describedby={
                    Object.keys(errors).length > 0 ? `${formId}-error-summary` : undefined
                  }
                >
                  {Object.keys(errors).length > 0 && (
                    <div
                      id={`${formId}-error-summary`}
                      role="alert"
                      className="rounded-sm border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                    >
                      Corrija os campos destacados antes de enviar.
                    </div>
                  )}

                  <Field
                    formId={formId}
                    label="Nome"
                    name="nome"
                    autoComplete="name"
                    error={errors.nome}
                  />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      formId={formId}
                      label="Telefone"
                      name="telefone"
                      type="tel"
                      autoComplete="tel"
                      error={errors.telefone}
                    />
                    <Field
                      formId={formId}
                      label="E-mail"
                      name="email"
                      type="email"
                      autoComplete="email"
                      error={errors.email}
                    />
                  </div>
                  <Field formId={formId} label="Assunto" name="assunto" error={errors.assunto} />
                  <Field
                    formId={formId}
                    label="Mensagem"
                    name="mensagem"
                    textarea
                    error={errors.mensagem}
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90"
                  >
                    Enviar mensagem <Send aria-hidden className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </AnimateIn>

          <AnimateIn variant="fade-left" delay={120} className="lg:col-span-2 space-y-6">
            <aside aria-labelledby="contact-info-heading">
            <div className="rounded-sm border border-border bg-card p-6">
              <h3 id="contact-info-heading" className="font-serif text-lg font-semibold text-navy">
                Contato direto
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <Item icon={MapPin}>
                  <address className="not-italic">
                    {siteConfig.address.streetAddress}
                    <br />
                    {siteConfig.address.neighborhood} — {siteConfig.address.addressLocality},{" "}
                    {siteConfig.address.addressRegion}
                  </address>
                </Item>
                <Item icon={Phone}>
                  <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>
                </Item>
                <Item icon={MessageCircle}>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${siteConfig.whatsappDisplay} (abre em nova aba)`}
                  >
                    {siteConfig.whatsappDisplay} (WhatsApp)
                  </a>
                </Item>
                <Item icon={Mail}>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </Item>
                <Item icon={Clock}>Segunda a Sexta · 08h às 18h</Item>
              </ul>
            </div>

            <div className="overflow-hidden rounded-sm border border-border">
              <iframe
                title="Localização do escritório na Av. Carlos Gomes, 700, Porto Alegre"
                src="https://www.google.com/maps?q=Av.+Carlos+Gomes,+700,+Porto+Alegre&output=embed"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
            </aside>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}

function Item({ icon: Icon, children }: { icon: typeof MapPin; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-foreground/90">
      <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
      <span>{children}</span>
    </li>
  );
}

function Field({
  formId,
  label,
  name,
  type = "text",
  textarea,
  autoComplete,
  error,
}: {
  formId: string;
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
  error?: string;
}) {
  const fieldId = `${formId}-${name}`;
  const errorId = `${fieldId}-error`;
  const cls =
    "w-full rounded-sm border border-input bg-background px-3 py-3 text-sm outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/20";

  return (
    <div className="block">
      <label
        htmlFor={fieldId}
        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-navy"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={fieldId}
          name={name}
          rows={5}
          className={cls}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          autoComplete={autoComplete}
          className={cls}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      )}
      {error && (
        <span id={errorId} role="alert" className="mt-1 block text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}
