# Site Dra. Doriam Silva — Estética Avançada

Next.js 16 (App Router) + React 19 + TypeScript + Swiper. Site 100% estático, pré-renderizado (rápido e bom para SEO).

## Rodar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # produção
```
Requer Node 20.9+ (recomendado 22).

## Onde editar o conteúdo
**Tudo fica em `src/content/site.ts`**: WhatsApp, Instagram, COREN, endereço, horários, slides do topo, tratamentos, depoimentos, FAQ e "Sobre".
Itens marcados `PROVISÓRIO` precisam dos dados reais.

- **WhatsApp:** `whatsapp: "55DDDNUMERO"`, só dígitos. Todos os botões usam esse número.
- **Mapa:** preencha `address.mapsQuery` (ex.: `"Rua X, 123, Cidade - UF"`) para ativar o mapa e o botão "Como chegar".
- **Foto da Dra.:** coloque em `public/img/dra-doriam.jpg` e defina `about.photo: "/img/dra-doriam.jpg"`. Enquanto estiver vazio, aparece a animação da logo.
- **Depoimentos:** preencha `testimonials` só com depoimentos reais e autorizados.
- **Domínio:** troque `site.url` (usado no sitemap, Open Graph e dados estruturados).

## Fotos do carrossel (topo)
Hoje são fotos do **Unsplash** (licença gratuita, uso comercial permitido): **ilustrativas, não são pacientes**. O site mostra o aviso "Imagens ilustrativas".
Para trocar por fotos reais, salve em `public/img/hero/` e use `image: "/img/hero/slide-1.jpg"` no slide. O `focus` ajusta o enquadramento (ex.: `"60% 40%"`).

> **Fotos de pacientes:** pela LGPD e pelas regras do Cofen (Res. 554/2017), só publique com **autorização de imagem por escrito**. Imagens de "antes e depois" exigem cuidado redobrado. Em caso de dúvida, consulte o Coren.

As imagens passam pelo otimizador do Next (`next/image`), que entrega AVIF/WebP no tamanho certo para cada tela. Os domínios permitidos estão em `next.config.ts`.

## Recursos
- Pré-loader com a logo (aro dourado + brilho), 1x por sessão, com botão "Pular"
- Carrossel full-screen com fade, zoom suave (Ken Burns), autoplay com barra de progresso, pausa, setas, teclado e swipe
- "Monte seu plano": objetivo + área → tratamentos sugeridos → mensagem pronta no WhatsApp
- Formulário de agendamento com validação e máscara de telefone → WhatsApp
- Tratamentos com filtro por categoria, FAQ, depoimentos (carrossel), mapa do Google
- SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`, dados estruturados (Schema.org `HealthAndBeautyBusiness`) para o Google
- Fontes hospedadas no próprio site (sem Google Fonts → mais rápido e melhor para LGPD)
- Acessibilidade: contraste ≥ 4.5:1, foco visível, alvos de 44px, `prefers-reduced-motion` respeitado
- Animação de abertura (`public/img/intro.mp4`) feita com HyperFrames

## Deploy
- **Vercel** (mais simples): importe o repositório → deploy automático.
- **VPS / Hostinger com Node:** `npm run build` e depois `npm start` (porta 3000) atrás de Nginx/PM2.
- **Hospedagem só estática (sem Node):** adicione `output: "export"` e `images: { unoptimized: true, ... }` em `next.config.ts`, rode `npm run build` e suba a pasta `out/`.

## Estrutura
```
src/app/            layout (SEO, fontes), page (seções), sitemap, robots, icon
src/components/     Preloader, Header, HeroCarousel, PlanQuiz, Treatments, Testimonials, BookingForm, MobileBar, Reveal, Icons
src/content/site.ts TODO o conteúdo
src/fonts/          Playfair Display, Inter, Cinzel (woff2)
public/img/         logo, marca, vídeo de abertura, poster
```
