import type { NextConfig } from "next";
import { ANCHOS, ANCHOS_CHICOS } from "./scripts/anchos.mjs";

const APP = "https://www.celeria.app";

const nextConfig: NextConfig = {
  // Esta página se ve en www.celeria.app: la app de celeria la pide a este proyecto. Por eso todo lo suyo (código, estilos,
  // fotos) vive adentro de /landing, que es lo único que la app le reenvía además de "/"
  assetPrefix: "/landing",
  images: { loader: "custom", loaderFile: "./src/lib/imagen.ts", deviceSizes: ANCHOS, imageSizes: ANCHOS_CHICOS },
  // Mirando este proyecto en su propia dirección (vista previa), estas páginas no existen acá: son de la app
  async redirects() {
    return ["/login", "/registro", "/terminos", "/privacidad", "/icon", "/apple-icon", "/manifest.webmanifest"].map((source) => ({
      source, destination: `${APP}${source}`, permanent: false,
    }));
  },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
