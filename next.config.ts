import type { NextConfig } from "next";

/**
 * Export estático: o site é servido por `serve` (arquivos estáticos puros)
 * no servidor caseiro (Termux). Sem SSR, sem `next start`, sem Route Handlers.
 *
 * - output: 'export'      -> gera HTML/CSS/JS estático em `out/`
 * - images.unoptimized    -> o otimizador de imagem do Next exige servidor Node
 * - trailingSlash: true   -> ajuda o `serve` a resolver /v2/ -> /v2/index.html
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
