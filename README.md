# Site Dra. Doriam Silva — Enfermeira Esteta

Landing page institucional em Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4.

**Estilos:** `src/app/site.css` tem o CSS próprio do site; `src/app/globals.css` carrega o Tailwind (sem o reset "preflight")
e define as cores/fontes da marca como classes (`bg-offwhite`, `text-gold`, `font-display`…).
A galeria do topo (`src/components/HeroCarousel.tsx`) é feita em Tailwind, a partir do template Carousel do Flowbite (MIT).
Site 100% estático e pré-renderizado (rápido e bom para SEO).

## Rodar
```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
```
Requer Node 20.9+.

## Onde editar o conteúdo
**Tudo fica em `src/content/site.ts`.** Itens marcados `PREENCHER` ou `PROVISÓRIO` aguardam dados reais.

- **WhatsApp:** `site.whatsapp = "55DDDNUMERO"` (só dígitos). Todos os botões usam esse número.
  Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem pronta para a pessoa escolher o contato.
  Cada procedimento tem a sua própria mensagem (`procedures.items[].msg`).
- **Instagram:** `site.instagram`.
- **Foto da Dra.:** salve em `public/img/dra-doriam.jpg` e defina `about.photo: "/img/dra-doriam.jpg"`.
  Enquanto estiver vazio, aparece a marca DS num espaço reservado.
- **Foto do topo:** `hero.image`. Hoje é uma foto ilustrativa do Unsplash (licença gratuita) — não é a clínica.
  Para usar a foto real, salve em `public/img/` e troque o caminho; depois mude `hero.imageIsPlaceholder` para `false`
  (isso remove a etiqueta "Imagem ilustrativa").
- **Domínio:** `site.url` (usado no sitemap, Open Graph e dados estruturados).

## Estrutura da página
1. Header fixo (fica translúcido ao rolar; menu em tela cheia no celular)
2. Galeria automática (logo abaixo do menu) — uma foto por procedimento; fotos e textos vêm de `procedures.items`
3. Apresentação — "Cuidado estético feito para você."
3. Procedimentos — 6 cards, cada um com "Pedir informações" → WhatsApp com mensagem do procedimento
4. Sobre mim
5. Chamada final — "Vamos conversar?"
6. Rodapé

## Arquivos
```
src/app/            layout (SEO, fontes, Schema.org), page (seções), globals.css (design), sitemap, robots, icon
src/components/     Header, MobileBar (botão flutuante do WhatsApp), Reveal (animação ao rolar), Icons
src/content/site.ts TODO o conteúdo
src/lib/wa.ts       links do WhatsApp e do Instagram
src/fonts/          Playfair Display, Inter (woff2, hospedadas no próprio site)
public/img/         marca DS, logo, poster (Open Graph)
```

## Identidade visual
Paleta (em `globals.css`): off-white `#FBF8F0`, bege `#F3E8D3`, champagne `#E8D7B5`, dourado `#765725`, marrom `#302820`.
Tipografia: Playfair Display (títulos) + Inter (textos e botões).
Acessibilidade: contraste ≥ 4.5:1, foco visível, alvos de toque de 44px, `prefers-reduced-motion` respeitado.

> **Fotos de pacientes:** pela LGPD e pelas regras do Cofen, só publique com autorização de imagem por escrito.

## Deploy
- **Vercel:** importe o repositório → deploy automático.
- **VPS / Hostinger com Node:** `npm run build` e `npm start` (porta 3000) atrás de Nginx/PM2.
- **Hospedagem só estática:** adicione `output: "export"` e `images: { unoptimized: true, ... }` em `next.config.ts`,
  rode `npm run build` e suba a pasta `out/`.

## Backup
A versão anterior do site (carrossel, quiz, formulário etc.) está em `.backup-site-v1/`.
