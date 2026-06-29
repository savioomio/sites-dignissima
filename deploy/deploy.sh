#!/data/data/com.termux/files/usr/bin/sh
# ============================================================
# Deploy do sites-dignissima no servidor caseiro (Termux/Android)
# ------------------------------------------------------------
# Chamado pelo servidor de webhook quando ha push na branch main.
# Faz: git pull -> npm install -> (fix nativo se preciso) -> build -> restart.
# Loga tudo em ~/deploy-dignissima.log.
#
# Next.js usa Webpack/SWC (nao Rollup), entao o problema do binario
# nativo do Rollup que existe no portfolio NAO deve aparecer aqui.
# Mesmo assim chamamos fix-rollup-termux.sh: ele e idempotente e so
# faz algo se encontrar o rollup nativo em node_modules.
# ============================================================
set -e

PROJ_DIR="${PROJ_DIR:-$HOME/sites-dignissima}"
PM2_APP="${PM2_APP:-dignissima}"
PREFIX=/data/data/com.termux/files/usr
export PATH="$PREFIX/bin:$PATH"
PM2="$PREFIX/bin/node $PREFIX/lib/node_modules/pm2/bin/pm2"

log() { echo "[deploy-dignissima $(date '+%Y-%m-%d %H:%M:%S')] $*"; }

cd "$PROJ_DIR"

log "Iniciando deploy em $PROJ_DIR"

log "git fetch + pull (main)"
git fetch origin main
git checkout main
git pull --ff-only origin main

log "npm install (legacy-peer-deps, ignore-scripts)"
npm install --legacy-peer-deps --ignore-scripts

log "aplicando fix de binario nativo (idempotente)"
sh "$PROJ_DIR/deploy/fix-rollup-termux.sh" "$PROJ_DIR" || log "fix opcional pulou/falhou — seguindo"

log "npm run build (next build -> out/)"
npm run build

log "restart do pm2 ($PM2_APP)"
$PM2 restart "$PM2_APP"

log "Deploy finalizado com sucesso."
