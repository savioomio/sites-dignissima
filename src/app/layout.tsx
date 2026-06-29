import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://dignissima.savioomiodev.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Digníssima — versões do site de aniversário",
  description:
    "Hub das versões do site de aniversário de namoro. v0, v1 e v2.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Digníssima — versões do site de aniversário",
    description:
      "Hub das versões do site de aniversário de namoro. v0, v1 e v2.",
    images: ["/og-dignissima.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digníssima — versões do site de aniversário",
    description:
      "Hub das versões do site de aniversário de namoro. v0, v1 e v2.",
    images: ["/og-dignissima.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
