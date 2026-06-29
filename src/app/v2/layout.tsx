import type { Metadata } from "next";

const SITE_URL = "https://dignissima.savioomiodev.com.br";

export const metadata: Metadata = {
  title: "Minha Digníssima - Sávio Pessôa",
  description: "Uma página especial, feita com carinho, apenas para você.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/v2`,
    title: "Minha Digníssima - Sávio Pessôa",
    description: "Uma página especial, feita com carinho, apenas para você.",
    images: [`${SITE_URL}/og-dignissima.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Minha Digníssima - Sávio Pessôa",
    description: "Uma página especial, feita com carinho, apenas para você.",
    images: [`${SITE_URL}/og-dignissima.png`],
  },
};

export default function V2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
