# Landing page INUV — 700 MEGA

Página de venda mobile-first da INUV Internet para o plano de **700 MEGA**:
**R$ 39,90/mês nos 3 primeiros meses** e, a partir do 4º mês, **R$ 99,90/mês**.
Todos os CTAs comerciais levam ao WhatsApp com a mensagem de consulta de
disponibilidade pré-preenchida.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4 (tokens da marca + CSS de composição)
- Fontes self-hosted (sem requisições ao Google Fonts)
- Sem backend, sem formulário e sem cadastro

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

O resultado fica em `dist/` e pode ser publicado em qualquer hospedagem estática
(Netlify, Vercel, Cloudflare Pages, S3, hospedagem tradicional etc.). A página
não usa rotas internas, então não precisa de configuração de SPA fallback.

## Onde alterar a oferta e o WhatsApp

Tudo fica em **`src/config/site.ts`**:

```ts
whatsappNumber: '5544920051446', // 55 + 44 + 92005-1446
phoneDisplay: '(44) 92005-1446',
whatsappMessage:
  'Olá! Vi a promoção da INUV de 700 MEGA por R$ 39,90 nos primeiros 3 meses e gostaria de consultar a disponibilidade para meu endereço.',
```

- O número atual é o WhatsApp definido para esta campanha, em formato
  internacional.
- Para trocar, use somente dígitos com DDI + DDD (ex.: `5544...`).
- A mensagem é usada em **todos** os CTAs (hero, header, oferta,
  disponibilidade, final, barra fixa mobile, botão flutuante e rodapé).
- Preços promocional e regular e quantidade de meses estão centralizados em
  `src/config/site.ts`; o nome do plano usado nos CTAs e na barra fixa também.
  Os textos editoriais, o `<title>`, as metatags, o JSON-LD e a imagem OG
  repetem "700 MEGA" e os valores: se a oferta mudar, revise também
  `src/sections/`, `index.html` e `public/brand/og-inuv-700.jpg`, além da
  mensagem pré-preenchida em `src/config/site.ts`.

## SEO e publicação

Antes de publicar, ajuste em **`index.html`**:

1. `link rel="canonical"` para a URL final da campanha.
2. `og:url`, `og:image` e `twitter:image` para o domínio final.
3. Se a página for publicada em um subdiretório, configure `base` no
   `vite.config.ts` e revise os caminhos absolutos de `public/` (ex.: `/brand/...`).

Já estão incluídos:

- `lang="pt-BR"`, title, description, robots, canonical e Open Graph/Twitter.
- Imagem social 1200×630 em `public/brand/og-inuv-700.jpg`.
- Favicon, apple-touch-icon e `theme-color`.
- JSON-LD de `Product`/`Offer` com o preço promocional e a descrição
  transparente da oferta.

## Analytics

Copie `.env.example` para `.env` e preencha apenas o que for usar:

```bash
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_META_PIXEL_ID=000000000000000
```

Com os IDs vazios, **nenhum script externo é carregado**. A inicialização e o
disparo ficam em `src/lib/analytics.ts`.

Cada CTA dispara:

- `dataLayer` / GA4: evento `cta_whatsapp_click` com `cta_location`
  (`header`, `hero`, `offer`, `availability`, `final`, `footer`,
  `sticky_mobile`, `floating_desktop`).
- Meta Pixel: evento customizado `WhatsAppClick` e `Contact`, com
  `content_name: "LP 700 MEGA"` e `content_category` da posição do CTA.
- Evento de DOM `inuv:cta-click` (útil para integrações próprias).

Para validar: abra o DevTools, vá em Network/Console e clique em um CTA; com
GA4 use o DebugView, com a Meta use o Events Manager/Test Events.

## Marca, fontes e imagens

- Cores oficiais: azul `#0047CC`, turquesa `#3FCCDD`, lima `#D4ED1A`.
- Logo oficial da INUV usado em `public/brand/` (versões colorida e branca).
- A tipografia original da marca é a **Riporno** (fonte comercial). Para manter
  a página leve e sem dependência de licença de webfont, usamos **Archivo**
  (display) e **DM Sans** (texto), self-hosted, como alternativas geométricas
  próximas. Se a INUV tiver a licença da Riporno, basta substituir os
  `@font-face` no início de `src/index.css` e os arquivos em `public/fonts/`.
- Não há fotos de banco de imagens; a direção de arte usa o octógono, linhas
  pontilhadas, tipografia e blocos de cor da identidade.

## Comportamento e acessibilidade

- Mobile-first, com oferta e CTA visíveis na primeira dobra em 320×568,
  360×640, 390×844 e 768×1024.
- Barra de CTA fixa no mobile a partir do momento em que o CTA do hero sai da
  tela; é escondida quando o CTA final está visível.
- Botão flutuante compacto no desktop/tablet (não cobre a oferta).
- `prefers-reduced-motion` desativa marquee, reveals, pulsos e transições.
- Skip link, foco visível, alvos de toque grandes, SVGs decorativos com
  `aria-hidden` e contraste revisado para textos pequenos.
- Sem pop-ups, sem formulários, sem player automático.

## Estrutura

```text
src/
  components/     Header, botões, ícones, logo, marca, CTA fixo
  config/         Número, mensagem, preços e dados da oferta
  hooks/          Reveal no scroll e visibilidade do CTA fixo
  lib/            Analytics e montagem do link do WhatsApp
  sections/       Hero, ticker, benefícios, oferta, disponibilidade, CTA final, footer
  index.css       Tokens, tipografia, composição responsiva e animações
public/
  brand/          Logos, marca, favicon, apple-touch-icon e imagem OG
  fonts/          Archivo e DM Sans (woff2)
```

## Checklist antes de subir

- [ ] Número de WhatsApp confirmado pela INUV.
- [ ] URL canônica e URLs de OG atualizadas.
- [ ] IDs de GA4/Meta preenchidos (se usados) e testados.
- [ ] Condições comerciais/instalação conferidas com o time.
- [ ] Rodar `npm run build` e testar um clique em cada CTA no domínio final.
