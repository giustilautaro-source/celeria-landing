/**
 * "Probar gratis": el formulario de la página de inicio. Lo que se usa en el
 * navegador (armar el WhatsApp, las mayúsculas) y en el servidor (revisar lo que llega antes de guardarlo).
 */

/** El código de cada país para el WhatsApp (Argentina, elegida de entrada) */
export const COUNTRIES: { code: string; flag: string; name: string; dial: string }[] = [
  { code: "ar", flag: "🇦🇷", name: "Argentina", dial: "54" },
  { code: "uy", flag: "🇺🇾", name: "Uruguay", dial: "598" },
  { code: "cl", flag: "🇨🇱", name: "Chile", dial: "56" },
  { code: "br", flag: "🇧🇷", name: "Brasil", dial: "55" },
  { code: "py", flag: "🇵🇾", name: "Paraguay", dial: "595" },
  { code: "bo", flag: "🇧🇴", name: "Bolivia", dial: "591" },
  { code: "pe", flag: "🇵🇪", name: "Perú", dial: "51" },
  { code: "co", flag: "🇨🇴", name: "Colombia", dial: "57" },
  { code: "mx", flag: "🇲🇽", name: "México", dial: "52" },
  { code: "es", flag: "🇪🇸", name: "España", dial: "34" },
  { code: "us", flag: "🇺🇸", name: "Estados Unidos", dial: "1" },
];

/**
 * El número completo, escrito como "+54 9 1155551234" (en Argentina, sin el 0 del código de área ni el 15).
 * Si no es un número que sirva, "".
 */
export function buildWhatsApp(country: string, raw: string): string {
  const c = COUNTRIES.find((x) => x.code === country) ?? COUNTRIES[0];
  let d = String(raw).replace(/\D/g, "");
  // Ya puso el código del país
  if (d.startsWith(c.dial) && d.length > c.dial.length + 7) d = d.slice(c.dial.length);
  d = d.replace(/^0+/, "");
  if (c.code === "ar") {
    if (d.startsWith("9") && d.length === 11) d = d.slice(1);
    // 11 15 5555 1234 → 11 5555 1234
    if (d.length === 12 && /^\d{2,4}15/.test(d)) d = d.replace(/^(\d{2,4})15/, "$1");
    return d.length === 10 ? `+54 9 ${d}` : "";
  }
  return d.length >= 6 && d.length <= 13 ? `+${c.dial} ${d}` : "";
}

/** Las palabras que van en minúscula en el medio ("Taller del Sur", "San Martín de los Andes") */
const SMALL = new Set(["de", "del", "la", "las", "los", "el", "y", "e", "en", "da", "do", "dos", "das", "van", "von"]);

/** La primera letra de cada palabra en mayúscula, mientras escribe ("pedro perez" → "Pedro Perez"). No cambia el largo. */
export function capitalizeWords(v: string): string {
  let n = 0;
  return v.replace(/[^\s,.()/-]+/g, (w) => {
    const first = n++ === 0;
    if (!first && SMALL.has(w.toLowerCase())) return w.toLowerCase();
    return w.charAt(0).toUpperCase() + w.slice(1);
  });
}

/** Sin espacios de más, y cortado al largo que entra en la base */
export const clean = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Lo que se pide en "¿Qué es tu negocio?" */
export const TRIAL_BUSINESS_TYPES = ["Taller mecánico", "Lubricentro", "Gomería", "Lavadero", "Concesionaria", "Flota de vehículos", "Otro"] as const;
/** "¿Cuántos trabajan?" (el plan Básico es para 1 usuario; el Negocio, hasta 5) */
export const TRIAL_TEAM_SIZES = ["Solo yo", "2 a 5", "6 a 10", "Más de 10"] as const;
/** "¿Cómo lo llevás hoy?" */
export const TRIAL_TOOLS = ["Papel o cuaderno", "Excel o planillas", "Otro sistema", "Nada todavía"] as const;

export type TrialRequest = {
  name: string; whatsapp: string; email: string; businessName: string; businessType: string; teamSize: string;
  location: string; tools: string[]; plan: string; needs: string;
};

/** Qué falta o está mal (en palabras, para "Falta …"), o null si está todo bien */
export function missingInTrial(r: TrialRequest): { field: keyof TrialRequest; text: string } | null {
  if (clean(r.name, 80).length < 2) return { field: "name", text: "Falta tu nombre." };
  if (!/^\+[0-9 ]{8,24}$/.test(r.whatsapp)) return { field: "whatsapp", text: r.whatsapp ? "Revisá tu WhatsApp: código de área y número." : "Falta tu WhatsApp." };
  if (r.email && !EMAIL_RE.test(r.email)) return { field: "email", text: "Revisá tu mail." };
  if (!r.businessType) return { field: "businessType", text: "Falta qué es tu negocio." };
  if (!r.teamSize) return { field: "teamSize", text: "Falta cuántos trabajan." };
  if (!clean(r.location, 120)) return { field: "location", text: "Falta dónde está." };
  return null;
}

/** El mismo pedido escrito como mensaje de WhatsApp: si no se pudo enviar, que nos escriba con todo ya puesto */
export function trialMessage(r: TrialRequest): string {
  const lines = [
    "Hola! Quiero probar celeria 14 días gratis.",
    "",
    `• Nombre: ${r.name}`,
    `• WhatsApp: ${r.whatsapp}${r.email ? ` · ${r.email}` : ""}`,
    `• Negocio: ${r.businessName ? `${r.businessName} · ` : ""}${r.businessType.toLowerCase()}, ${r.teamSize === "Solo yo" ? "trabajo solo" : `trabajan ${r.teamSize.toLowerCase()}`}`,
    `• Dónde: ${r.location}`,
  ];
  if (r.tools.length) lines.push(`• Hoy lo llevo con: ${r.tools.join(", ").toLowerCase()}`);
  if (r.plan) lines.push(`• Plan: ${r.plan}`);
  if (r.needs) lines.push(`• Quiero resolver: ${r.needs}`);
  return lines.join("\n");
}
