# Oliveira & Martins Advogados Associados

Site institucional do escritório **Oliveira & Martins Advogados Associados**, desenvolvido com React, TanStack Start e deploy server-side na Vercel.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [TanStack Start](https://tanstack.com/start) / [TanStack Router](https://tanstack.com/router)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [Nitro](https://nitro.build/) (preset Vercel)
- [Vite 8](https://vite.dev/)

## Funcionalidades

- Páginas institucionais completas (home, sobre, áreas de atuação, blog, FAQ e contato)
- SSR com TanStack Start e output otimizado para Vercel
- SEO: meta tags, Open Graph, Twitter Cards, JSON-LD, `robots.txt` e `sitemap.xml`
- Acessibilidade: skip link, foco visível, ARIA, navegação por teclado e suporte a `prefers-reduced-motion`
- Animações de entrada no scroll e contador animado de estatísticas na home
- Formulário de contato com validação (Zod)
- Identidade visual navy (`#0F172A`) + gold (`#C9A86A`)

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Home com hero, estatísticas, áreas, diferenciais e depoimentos |
| `/sobre` | História, missão, visão, valores e equipe |
| `/areas` | Listagem das áreas de atuação |
| `/areas/:slug` | Página detalhada de cada área (civil, trabalhista, etc.) |
| `/blog` | Blog jurídico com busca e filtros por categoria |
| `/faq` | Perguntas frequentes |
| `/contato` | Formulário, dados de contato e mapa |

## Pré-requisitos

- Node.js **20+**
- npm (ou bun)

## Instalação

```bash
git clone https://github.com/rodrigordgfs/Oliveira-Martins-Avogados.git
cd Oliveira-Martins-Avogados
npm install
```

Copie o arquivo de ambiente:

```bash
cp .env.example .env
```

Ajuste `VITE_SITE_URL` com a URL pública do site (sem barra no final).

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (gera `.vercel/output/`) |
| `npm run preview` | Preview do build local |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

## Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `VITE_SITE_URL` | URL pública do site, usada em canonical, Open Graph, sitemap e JSON-LD |

Na Vercel, configure em **Settings → Environment Variables**:

- **Production:** `https://seudominio.com.br`
- **Preview:** URL do deploy de preview

## Estrutura do projeto

```
src/
├── assets/           # Imagens dos heros
├── components/
│   ├── site/         # Componentes do site (header, footer, animações, etc.)
│   └── ui/           # Componentes shadcn/ui
├── hooks/            # Hooks (in-view, reduced-motion)
├── lib/
│   ├── site-config.ts   # Dados globais do escritório
│   ├── site-data.ts     # Conteúdo (áreas, FAQ, artigos, equipe)
│   └── seo.ts           # Helpers de SEO e JSON-LD
├── routes/           # Rotas file-based (TanStack Router)
├── styles.css        # Design system e utilitários Tailwind
└── server.ts         # Entry SSR
public/               # Favicon, OG image, robots.txt, sitemap.xml
```

## Deploy na Vercel

O projeto já está configurado para deploy na Vercel:

1. Importe o repositório na [Vercel](https://vercel.com)
2. Defina `VITE_SITE_URL` nas variáveis de ambiente
3. O build usa `npm run build` e o preset Nitro `vercel` (ver `vite.config.ts` e `vercel.json`)

Não é necessário selecionar framework — o output é gerado pelo Nitro.

## Personalização

- **Dados do escritório:** `src/lib/site-config.ts`
- **Conteúdo das páginas:** `src/lib/site-data.ts`
- **Imagens dos heros:** `src/assets/` e `src/lib/page-hero-images.ts`
- **SEO por rota:** meta tags em cada arquivo em `src/routes/`

## Licença

Projeto privado — todos os direitos reservados.
