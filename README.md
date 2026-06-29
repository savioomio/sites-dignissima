# sites-dignissima

Hub das versões do site de aniversário de namoro, servido em
**`dignissima.savioomiodev.com.br`**.

- **`/`** — hub (home) que lista e linka cada versão.
- **`/v0`** — primeira versão, HTML/CSS/JS estático puro _(placeholder)_.
- **`/v1`** — segunda versão, HTML/CSS/JS estático puro _(placeholder)_.
- **`/v2`** — versão atual em React + Three.js ("Minha Digníssima").

## Stack

Next.js (App Router) com **`output: 'export'`** → gera HTML/CSS/JS estático em
`out/`, sem precisar de Node em produção. O site é servido por `serve` num
celular Android (Termux) exposto via Cloudflare Tunnel.

- `images: { unoptimized: true }` — o otimizador de imagem do Next exige servidor.
- `trailingSlash: true` — `serve` resolve `/v2/` → `/v2/index.html`.
- v0/v1 são estáticos puros em `public/v0/` e `public/v1/` (não passam pelo Next).

## Desenvolvimento

```sh
npm install --legacy-peer-deps
npm run dev        # http://localhost:3000
npm run build      # gera out/
npx serve out      # serve o build estático localmente
```

## Deploy

Automático por webhook no servidor caseiro. Veja [`deploy/README.md`](deploy/README.md).

## Assets

- 79 fotos em `public/assets/dignissima/1.webp … 79.webp`.
- Fonte "Love Buble" em `public/fonts/LoveBubleRegular.woff2`.
- og-image em `public/og-dignissima.png`.
- Áudio versionado em `public/assets/dignissima/two_year_dating_anniversary_song.(m4a|ogg)`,
  carregado pela v2 por caminho relativo.

> Site **privado / não indexado**: todas as páginas têm `noindex, nofollow` e o
> `robots.txt` bloqueia tudo (`Disallow: /`). Não há sitemap.
