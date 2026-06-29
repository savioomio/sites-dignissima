#!/data/data/com.termux/files/usr/bin/sh
# ============================================================
# Fix de binario nativo para Termux/Android (Bionic libc)
# ------------------------------------------------------------
# Next.js usa Webpack/SWC por padrao, entao normalmente NAO precisa
# deste fix. Ele e mantido por seguranca: se em algum momento o build
# puxar o Rollup nativo (@rollup/rollup-android-arm64) e ele falhar
# com "__emutls_get_address" (simbolo da glibc/libgcc ausente na
# Bionic libc do Android), trocamos pelo fallback WebAssembly.
#
# Idempotente: pode rodar varias vezes. Se nao houver rollup nativo
# instalado, ele simplesmente sai sem fazer nada.
#
# --- SWC (caso o build do Next falhe por binario nativo do SWC) ---
# Se o `next build` falhar por causa do binario nativo do SWC
# (@next/swc-android-arm64 ou similar), force o fallback WASM:
#   export NEXT_DISABLE_SWC_WASM=0
# ou instale @next/swc-wasm-nodejs e deixe o Next cair no WASM.
# Veja o README para detalhes.
# ============================================================
set -e

PROJ_DIR="${1:-$HOME/sites-dignissima}"
cd "$PROJ_DIR"

# Descobre a versao do rollup instalada para casar a versao do wasm-node
ROLLUP_VER=$(node -p "require('./node_modules/rollup/package.json').version" 2>/dev/null || echo "")

if [ -z "$ROLLUP_VER" ]; then
  echo "[fix-rollup] rollup nao encontrado em node_modules — nada a fazer (esperado no Next)."
  exit 0
fi

# Se ja esta com WASM aplicado, nao faz nada
if [ -f "node_modules/rollup/dist/wasm-node/bindings_wasm_bg.wasm" ]; then
  echo "[fix-rollup] WASM ja aplicado (rollup $ROLLUP_VER). OK."
  exit 0
fi

echo "[fix-rollup] Instalando @rollup/wasm-node@$ROLLUP_VER ..."
npm install --legacy-peer-deps --ignore-scripts --no-save "@rollup/wasm-node@$ROLLUP_VER"

echo "[fix-rollup] Copiando dist do wasm-node sobre o rollup nativo ..."
cp -r node_modules/@rollup/wasm-node/dist/* node_modules/rollup/dist/

if [ -f "node_modules/rollup/dist/wasm-node/bindings_wasm_bg.wasm" ]; then
  echo "[fix-rollup] OK — rollup $ROLLUP_VER agora usa WASM."
else
  echo "[fix-rollup] ERRO: WASM nao foi aplicado corretamente." >&2
  exit 1
fi
