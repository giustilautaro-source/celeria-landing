import type { Metadata, Viewport } from "next";
import { Figtree, Inter, Sora } from "next/font/google";
import "./globals.css";

// Figtree para leer y para los títulos, Sora para los precios. Inter queda de respaldo
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["400", "600", "700", "800"] });

/** El ícono y los datos para instalarla en el celular los da la app de celeria, en el mismo dominio. */
export const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  icons: { icon: { url: "/icon", type: "image/png", sizes: "64x64" }, apple: { url: "/apple-icon", type: "image/png", sizes: "180x180" } },
  appleWebApp: { capable: true, title: "celeria.", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#121212" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: la página le pone data-motion antes de cargar (ver movimiento.tsx)
    <html lang="es-AR" className={`${figtree.variable} ${inter.variable} ${sora.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
