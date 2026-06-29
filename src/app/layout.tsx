import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://dignissima.savioomiodev.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Digníssima",
  description: "Um cantinho nosso.",
  // Site privado: não indexar em nenhuma página.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      {/* suppressHydrationWarning: extensões de navegador (ex.: ColorZilla
          injeta cz-shortcut-listen) alteram o <body> antes do React hidratar.
          É ruído só de dev; não afeta o export estático em produção. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
