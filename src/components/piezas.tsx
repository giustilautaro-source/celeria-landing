import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Piezas de la página: íconos, botones y los marcos de la compu y el celular.
 */

/** Íconos de línea de la landing (24×24, trazo). */
const PATHS = {
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  users: "M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM22 19v-1a4 4 0 0 0-3-3.9M16 4.1a4 4 0 0 1 0 7.8",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z",
  file: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5",
  calendar: "M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4 10h16M8 3v4M16 3v4",
  cash: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10v.01M18 14v.01",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  chart: "M4 20h16M7 16v-5M12 16V6M17 16v-8",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3",
  truck: "M3 6h11v9H3zM14 9h4l3 3v3h-7M7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  droplet: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  sparkle: "M12 3l1.8 4.6L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.9zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z",
  building: "M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3",
  car: "M5 16h14M6 16l1.5-5h9L18 16M5 16v3h2v-3M17 16v3h2v-3",
  check: "M5 12l5 5L20 7",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0",
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  camera: "M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  cloud: "M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5v.01",
  garage: "M2 10l10-6 10 6M4 9v12h16V9M8 21v-8h8v8M8 16h8M8 18.5h8",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  box: "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  badge: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 12a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zM5.3 17a3.7 3.7 0 0 1 7.4 0M15 9.5h3M15 13.5h3",
  receipt: "M5 2h14v20l-3.5-2-3.5 2-3.5-2-3.5 2zM8.5 7h7M8.5 11h7M8.5 15h4.5",
  money: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM15.5 8.5h-5a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4h-5M12 6.5v11",
} as const;
export type LIconName = keyof typeof PATHS;

export function LIcon({ name, className = "size-5" }: { name: LIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Botón de la landing, tipo píldora: azul de celeria (la acción principal), negro, blanco sobre oscuro, o con borde. */
/**
 * `trial`: abre el formulario "Probar gratis" (TrialDialog) en vez de seguir el link; con un plan, ya elegido.
 * Sin JavaScript, sigue el link.
 */
export function LButton({ href, children, tone = "dark", className, trial }: { href: string; children: ReactNode; tone?: "dark" | "blue" | "light" | "outline" | "outlineLight"; className?: string; trial?: boolean | string }) {
  return (
    <a
      href={href}
      data-prueba={trial ? "" : undefined}
      data-plan={typeof trial === "string" ? trial : undefined}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        tone === "dark" && "bg-[#121212] text-white hover:bg-black focus-visible:outline-[#121212]",
        tone === "blue" && "bg-[#1f2933] font-semibold text-white hover:bg-[#111820] focus-visible:outline-[#1f2933]",
        tone === "light" && "bg-white text-[#121212] hover:bg-white/90 focus-visible:outline-white",
        tone === "outline" && "border border-[#121212]/20 bg-white text-[#121212] hover:bg-[#F4F5F6] focus-visible:outline-[#121212]",
        tone === "outlineLight" && "border border-white/30 text-white hover:bg-white/10 focus-visible:outline-white",
        className,
      )}
    >
      {children}
    </a>
  );
}

/*
 * Marcos oficiales de Apple (Apple Design Resources, "Product Bezels"): la
 * captura va debajo y el marco encima, con la pantalla en el lugar exacto
 * del hueco transparente del PNG (medido en píxeles del marco).
 */
const MACBOOK: Bezel = { src: "/landing/macbook-pro-14.png", w: 3860, h: 2540, screen: { x: 418, y: 288, w: 3024, h: 1964 } };
// La pantalla del iPhone tiene las esquinas redondeadas (~55 de 402 puntos): si no, la captura asoma por las puntas
const IPHONE: Bezel = { src: "/landing/iphone-17-pro.png", w: 1350, h: 2760, screen: { x: 72, y: 69, w: 1206, h: 2622 }, radius: "13.7% / 6.3%" };

type Bezel = { src: string; w: number; h: number; screen: { x: number; y: number; w: number; h: number }; radius?: string };

function Device({ device, src, alt, priority, sizes, className, screen: overlay }: { device: Bezel; src?: string; alt: string; priority?: boolean; sizes: string; className?: string; screen?: ReactNode }) {
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;
  const { screen } = device;
  // `className` (márgenes, relleno, ancho) va afuera: la caja de adentro mide
  // exactamente lo que el marco, así la pantalla siempre cae en su hueco.
  return (
    <div className={className}>
      <div className="relative" style={{ aspectRatio: `${device.w} / ${device.h}` }}>
        <div className="absolute overflow-hidden bg-[#f4f5f6]" style={{ left: pct(screen.x, device.w), top: pct(screen.y, device.h), width: pct(screen.w, device.w), height: pct(screen.h, device.h), borderRadius: device.radius }}>
          {src && <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />}
          {overlay}
        </div>
        <Image src={device.src} alt="" aria-hidden="true" fill priority={priority} sizes={sizes} />
      </div>
    </div>
  );
}

/** MacBook Pro 14" con la captura en la pantalla (3024×1964). Como mucho ~1024 px de ancho en la página. */
export function MacFrame({ src, alt, priority = false, className, screen }: { src: string; alt: string; priority?: boolean; className?: string; screen?: ReactNode }) {
  return <Device device={MACBOOK} src={src} alt={alt} priority={priority} sizes="(min-width: 1100px) 1024px, 95vw" className={cn("drop-shadow-[0_30px_40px_rgba(0,0,0,0.22)]", className)} screen={screen} />;
}

/** iPhone 17 Pro con la captura en la pantalla (1206×2622), o algo dibujado encima (`screen`). Como mucho 18 rem de ancho. */
export function PhoneFrame({ src, alt, className, screen }: { src?: string; alt: string; className?: string; screen?: ReactNode }) {
  return <Device device={IPHONE} src={src} alt={alt} sizes="(min-width: 640px) 288px, 75vw" className={cn("drop-shadow-[0_30px_40px_rgba(18,18,18,0.25)]", className)} screen={screen} />;
}
