# Deploy automático — sites-dignissima (Termux/Android + Cloudflare Tunnel)

Mesma arquitetura do portfólio (`meu-portfolio-3d`). O site é servido por um
celular Android rodando Termux, exposto via Cloudflare Tunnel (`casa`). Como o
celular está atrás de CGNAT (sem IP público), o deploy automático **não** usa
SSH — usa um **webhook**: o GitHub avisa o celular quando há push na `main`, e o
celular se atualiza sozinho.

Subdomínio: **`dignissima.savioomiodev.com.br`**.

## Fluxo

```
git push main
   → GitHub dispara webhook (POST assinado com HMAC)
   → deploy-dignissima.savioomiodev.com.br (Cloudflare Tunnel)
   → webhook-server.cjs no celular (porta 3003, só localhost)
   → valida assinatura → deploy.sh
   → git pull + npm install + (fix nativo) + next build (out/) + pm2 restart dignissima
```

## Portas (servidor caseiro)

| serviço              | porta |
| -------------------- | ----- |
| portfólio `serve`    | 3000  |
| **dignissima `serve`** | **3001** |
| portfólio webhook    | 3002  |
| **dignissima webhook** | **3003** |

## Arquivos

- `webhook-server.cjs` — servidor HTTP (Node puro) que valida o webhook do
  GitHub e dispara o deploy. Roda via pm2 (`dignissima-webhook`), só em
  `127.0.0.1`, porta **3003**.
- `deploy.sh` — `git pull` + `npm install` + build + `pm2 restart dignissima`.
- `fix-rollup-termux.sh` — fallback WASM para binário nativo (idempotente;
  normalmente não faz nada porque o Next usa Webpack/SWC, não Rollup).

## Build estático

O projeto é **Next.js com `output: 'export'`** → `npm run build` gera `out/`
com arquivos estáticos puros (`index.html`, `v0/index.html`, `v1/index.html`,
`v2/index.html`). Nenhum Node em produção — o `serve` só entrega arquivos.

> **Áudio e og-image:** a v2 referencia
> `https://dignissima.savioomiodev.com.br/assets/dignissima/two_year_dating_anniversary_song.(m4a|ogg)`.
> O `og-dignissima.png` já está versionado em `public/`. Os **arquivos de áudio
> NÃO estão no repositório** (eram servidos por URL absoluta no servidor).
> Copie os dois arquivos de áudio para `public/assets/dignissima/` **no celular**
> (ou suba ao repo) antes do build, senão a música não toca.

---

## Passos manuais no celular (uma vez)

### 1. Clonar e servir o site (porta 3001)

```sh
cd ~
git clone https://github.com/savioomio/sites-dignissima.git
cd sites-dignissima
npm install --legacy-peer-deps --ignore-scripts
# (copie os áudios para public/assets/dignissima/ antes do build — ver nota acima)
npm run build
pm2 serve out 3001 --name dignissima --spa
pm2 save
```

> O `serve.json` em `public/` (copiado para `out/`) define o cache dos assets.
> Se usar o pacote `serve` em vez do `pm2 serve`, rode: `serve -s out -l 3001`.

### 2. Subir o webhook (porta 3003)

```sh
# crie o segredo (mesmo valor vai no GitHub)
openssl rand -hex 32 > ~/.webhook-secret-dignissima

export WEBHOOK_SECRET="$(cat ~/.webhook-secret-dignissima)"
pm2 start ~/sites-dignissima/deploy/webhook-server.cjs --name dignissima-webhook
pm2 save
```

> Para o pm2 reler o segredo em reboots, garanta que `WEBHOOK_SECRET` esteja no
> ambiente do pm2 (ex.: `pm2 set` / arquivo de env / `pm2 restart dignissima-webhook --update-env`).

### 3. Cloudflare Tunnel

Em `~/.cloudflared/config.yml`, sob `ingress:` (antes do `service: http_status:404`):

```yaml
  - hostname: dignissima.savioomiodev.com.br
    service: http://localhost:3001
  - hostname: deploy-dignissima.savioomiodev.com.br
    service: http://localhost:3003
```

E criar os DNS do túnel `casa`:

```sh
cloudflared tunnel route dns casa dignissima.savioomiodev.com.br
cloudflared tunnel route dns casa deploy-dignissima.savioomiodev.com.br
```

Reinicie o cloudflared (`pm2 restart cloudflared`, ou como estiver rodando).

### 4. Webhook no GitHub

Settings → Webhooks → Add webhook:

- Payload URL: `https://deploy-dignissima.savioomiodev.com.br/webhook`
- Content type: `application/json`
- Secret: o conteúdo de `~/.webhook-secret-dignissima`
- Events: apenas **push**

Teste: o GitHub manda um `ping` ao salvar → o log
(`~/deploy-dignissima.log`) deve mostrar "Recebido ping do GitHub — OK."

---

## Troubleshooting — build no Termux

- **Erro de binário nativo do Rollup** (`__emutls_get_address`): não deve
  ocorrer (Next usa Webpack/SWC). Se ocorrer, o `deploy.sh` já chama
  `fix-rollup-termux.sh`, que troca o Rollup nativo pelo `@rollup/wasm-node`.
- **Erro de binário nativo do SWC** (`@next/swc-android-*`): force o fallback
  WASM antes do build:
  ```sh
  npm install @next/swc-wasm-nodejs --legacy-peer-deps --no-save
  export NEXT_DISABLE_SWC_WASM=0
  npm run build
  ```
  Se isso virar rotina, mova esses comandos para dentro do `deploy.sh`.
- Sempre teste `npm run build` manualmente a primeira vez no celular para
  detectar esses problemas cedo.
