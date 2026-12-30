import Image from "next/image";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Logo, WhatsAppIcon } from "@/components/marca";
import { LButton, LIcon, MacFrame, PhoneFrame, type LIconName } from "@/components/piezas";
import { PLANS, type PlanCode } from "@/lib/planes";
import { cn } from "@/lib/cn";
import { LandingMotion, MOTION_BOOT } from "@/components/movimiento";
import { MobileMenu } from "@/components/menu-celular";
import { BgVideo } from "@/components/video-fondo";
import { TrialDialog } from "@/components/formulario-prueba";

const SITE = "https://www.celeria.app";
const TITLE = "celeria. | Software de gestión automotor";
const DESCRIPTION =
  "Menos papeles. Más tiempo para los autos. celeria es el sistema para talleres, lubricentros y lavaderos: clientes, vehículos, presupuestos, trabajos y cobros en un solo lugar. Probalo 14 días gratis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "celeria.",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/landing/compartir-celeria.jpg", width: 1200, height: 630, alt: "celeria.: Menos papeles. Más tiempo para los autos." }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/landing/compartir-celeria.jpg"] },
};

/** WhatsApp de consultas, con el mensaje ya escrito */
const WHATSAPP = `https://wa.me/5491173019000?text=${encodeURIComponent("Hola! Quiero saber más sobre celeria.")}`;
/** "Probar gratis": abre el formulario (TrialDialog); sin JavaScript, va a crear la cuenta */
const SIGNUP = "/registro";
const WHATSAPP_EMPRESAS = `https://wa.me/5491173019000?text=${encodeURIComponent("Hola! Quiero el plan Empresa de celeria.")}`;

const NAV: [string, string][] = [
  ["#como-funciona", "Cómo funciona"],
  ["#funciones", "Funciones"],
  ["#precios", "Precios"],
  ["#preguntas", "Preguntas"],
];

/** Cómo funciona: por dónde pasa el auto, en una línea. */
const STEPS: [LIconName | "whatsapp", string, string][] = [
  ["car", "Ingresó", "Anotás qué tiene y le mandás el presupuesto."],
  ["wrench", "En reparación", "Cargás los repuestos y la mano de obra."],
  ["check", "Terminado", "Queda listo, con el total para cobrar."],
  ["whatsapp", "Avisado", "Le escribís al cliente que ya puede retirarlo."],
];

/** Avisos de service: cómo hace celeria para que el cliente vuelva. */
const SERVICE: [LIconName | "whatsapp", string, string][] = [
  ["wrench", "Terminás el service", "Y anotás cuándo le toca el próximo: en una fecha o a tantos kilómetros."],
  ["bell", "celeria te avisa", "Cuando se acerca, te muestra a quién le toca. Sin revisar el cuaderno."],
  ["whatsapp", "Un toque y le llega", "El mensaje ya está escrito. Lo mandás desde tu WhatsApp y el cliente vuelve."],
];

/** El mensaje de ejemplo, el mismo que arma la app. */
const SERVICE_MSG = "Hola Carlos! ¿Cómo estás? Te escribimos de Mecánica Del Sur.\nSe acerca el service (o a los 70.000 km, lo que llegue primero) a tu Chevrolet Onix (AC 712 RT).\n¿Querés que coordinemos un turno?";

/** Alta de clientes: el cliente carga sus datos desde su celular. */
const INTAKE: [LIconName | "whatsapp", string, string][] = [
  ["whatsapp", "Con un link o escaneando un QR", "El link se lo mandás por WhatsApp. El QR lo escanea en el mostrador."],
  ["camera", "Le saca una foto a la cédula", "De frente y dorso. Casi todos los datos se completan solos. Si no la tiene a mano, los escribe."],
  ["check", "Te llega todo listo", "Lo revisás y lo agregás. La foto de la cédula queda en la ficha del auto."],
];

/** Todas las funciones, como están en el menú de la app (y con sus mismos nombres). */
const FEATURES: [LIconName, string, string][] = [
  ["garage", "Taller", "En qué anda cada auto y quién lo arregla."],
  ["file", "Presupuestos", "Los armás en un minuto y van por WhatsApp."],
  ["calendar", "Agenda", "Con turnos que te piden por internet."],
  ["users", "Clientes", "Cada auto con su dueño y su historial."],
  ["bell", "Recordatorios", "Te avisa a quién le toca el service."],
  ["star", "Reseñas", "Les pedís su opinión en Google."],
  ["card", "Cobros", "Con Mercado Pago, y ves quién te debe."],
  ["receipt", "Facturas", "Salen por ARCA, con los datos ya cargados."],
  ["money", "Finanzas", "Cuánto facturaste y cuánto ganaste."],
  ["cash", "Gastos", "Alquiler, luz e impuestos de cada mes."],
  ["truck", "Proveedores", "Qué les compraste y cuánto les debés."],
  ["box", "Stock", "Qué repuestos tenés y cuáles quedan pocos."],
  ["badge", "Empleados", "Sueldos, pagos, vacaciones y faltas."],
  ["chart", "Estadísticas", "Cómo viene el negocio, mes a mes."],
];

/** Para quién es: los tres rubros principales. */
const KINDS: { title: string; text: string; src: string; alt: string }[] = [
  { title: "Talleres mecánicos", text: "Reparaciones, presupuestos y repuestos, en orden.", src: "/landing/rubro-taller.jpg", alt: "Un taller moderno con luces LED y un auto arriba del elevador" },
  { title: "Lubricentros", text: "Aceite, filtros y el próximo service de cada auto.", src: "/landing/rubro-lubri.jpg", alt: "Una mano con guante carga aceite en el motor de un auto" },
  { title: "Lavaderos y estética automotor", text: "Turnos, lavados y cobros, sin papelitos.", src: "/landing/rubro-lavadero.jpg", alt: "Una camioneta cubierta de espuma dentro de un lavadero" },
];

/** Confianza: el acompañamiento y los datos. */
const TRUST: [LIconName, string, string][] = [
  ["users", "Te ayudamos a empezar", "Hacemos el alta juntos, sin costo, y te dejamos andando."],
  ["phone", "Soporte por WhatsApp", "Te atiende una persona, por el mismo WhatsApp de siempre."],
  ["cloud", "Tus datos, seguros", "Guardados en la nube. Cada negocio ve solo lo suyo, con usuario y contraseña."],
];

const FAQ: [string, string][] = [
  ["¿Para qué negocios sirve?", "Para cualquier negocio que recibe autos, les hace un trabajo y cobra: talleres mecánicos, de chapa y pintura, de electricidad del automotor y de motos, lubricentros, gomerías, lavaderos y detailing, instaladores de GNC, polarizados, audio y accesorios. Al crear la cuenta elegís tu rubro y celeria arranca con tus servicios cargados."],
  ["¿Necesito instalar algo?", "No. Funciona en el navegador, desde la computadora, la tablet o el celular. Entrás con tu mail y tu contraseña."],
  ["¿celeria trae solo los datos de un auto por la patente?", "No los saca de internet: los cargás vos, o el cliente desde su celular con una foto de la cédula. Desde ahí, cada vez que escribís la patente aparece todo, con su historial."],
  ["¿Tengo que pasar todo lo que tengo anotado?", "No. Elegís un día y desde ahí cargás los autos que van entrando. El cuaderno viejo queda como está."],
  ["¿Qué pasa cuando terminan los 14 días?", "Elegís tu plan y seguís igual. Si no, tenés 7 días más con todo; después la cuenta queda en modo lectura (ves todo, pero no cargás nada nuevo). Tus datos no se borran."],
  ["¿Cómo se paga?", "Con Mercado Pago, se debita solo cada mes. Precio final, sin IVA aparte. Lo dejás cuando quieras, sin multa ni permanencia."],
  ["¿Puedo cobrarles a mis clientes con Mercado Pago?", "Sí. Conectás tu cuenta de Mercado Pago y le mandás al cliente el link para pagar con tarjeta, débito o dinero en cuenta. La plata va directo a tu cuenta y el pago se anota solo en el trabajo y en la caja."],
  ["¿Incluye factura electrónica?", "Sí. celeria está conectada con ARCA: desde el trabajo tocás Facturar y la factura electrónica sale al momento, con los datos ya cargados. Sin entrar a la página de ARCA ni copiar datos."],
];

/** Demora de una animación (para escalonar): `style={d(120)}`. */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* Globitos alrededor de la MacBook de la portada: cosas que la app hace de verdad */
const CHIPS: { icon: "whatsapp" | LIconName; tone: string; title: string; text: string; place: string; delay: number }[] = [
  { icon: "whatsapp", tone: "bg-[#25D366]", title: "Presupuesto enviado", text: "Juan · VW Gol Trend", place: "left-[-2%] top-[14%] lg:left-[-2%] xl:left-[-6%] min-[1440px]:left-[-9%]", delay: 300 },
  { icon: "check", tone: "bg-[#1e7f4a]", title: "Aprobó el presupuesto", text: "Carlos · Chevrolet Onix", place: "right-[1%] top-[6%] lg:right-[-1%] xl:right-[-5%] min-[1440px]:right-[-7%]", delay: 700 },
  { icon: "cash", tone: "bg-[#1f2933]", title: "Cobrado $ 186.000", text: "María · Peugeot 208", place: "left-[3%] bottom-[22%] lg:left-[-1%] xl:left-[-5%]", delay: 1100 },
];

function HeroChips() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden sm:block">
      {CHIPS.map((c) => (
        <div key={c.title} style={d(c.delay)} className={cn("chip glass-float glass-chip absolute flex items-center gap-3 rounded-2xl py-2.5 pr-4 pl-2.5 text-left", c.place)}>
          <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full text-white", c.tone)}>
            {c.icon === "whatsapp" ? <WhatsAppIcon className="size-5" /> : <LIcon name={c.icon} className="size-5" />}
          </span>
          <span>
            <span className="block text-sm font-semibold leading-tight">{c.title}</span>
            <span className="block text-xs text-[#2f343e]">{c.text}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Título de sección: etiqueta chiquita en azul y título grande con el punto rojo. */
function Title({ eyebrow, title, accent, text, id, center = true }: { eyebrow: string; title: string; accent?: string; text?: string; id: string; center?: boolean }) {
  return (
    <div data-reveal className={cn("mb-10 max-w-3xl sm:mb-12", center && "mx-auto text-center")}>
      <p className="mb-3 text-xs font-bold tracking-[0.16em] text-[#1f2933] uppercase">{eyebrow}</p>
      <h2 id={id} className="text-balance font-brand text-[1.9rem] font-bold leading-[1.08] tracking-[-0.035em] text-[#121212] sm:text-[2.8rem]">
        {title}<Dot />
        {accent && <><br /><span className="text-[#1f2933]">{accent}<Dot /></span></>}
      </h2>
      {text && <p className="mt-4 text-lg text-[#5B6270]">{text}</p>}
    </div>
  );
}

/** El punto violeta de launa al final de los títulos (como en el manual de marca). */
const Dot = () => <span className="text-[#7A3CE0]">.</span>;
/** El mismo punto sobre fondo oscuro. */
const DotLight = () => <span className="text-[#7A3CE0]">.</span>;

const Check = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-center gap-1.5"><LIcon name="check" className="size-4 text-[#16845B]" />{children}</li>
);

/**
 * Página de inicio. Pensada para que un dueño de taller entienda en segundos qué
 * es celeria, cómo le ahorra trabajo, cómo lo ayuda a ganar más y cuánto cuesta.
 * Orden: portada, cómo funciona (una línea de pasos), funciones, avisos de
 * service, alta de clientes, para quién, precios, confianza, preguntas y cierre.
 * Solo muestra lo que la app hace hoy.
 */
export default function Landing() {
  return (
    <div className="glass-site bg-white text-[#121212]">
      {/* Antes de pintar: lo que aparece al bajar arranca escondido (ver movimiento.tsx) */}
      <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      <LandingMotion />
      <Header />

      <main>
        {/* 1. PORTADA: qué es, el beneficio y la prueba gratis; la app en la compu y en el celular */}
        {/* La foto del taller oscuro, oscurecido en grafito y
            fundido a blanco abajo; el texto en blanco encima y la app grande en la compu y el celular */}
        <section className="relative overflow-hidden px-4 pt-[114px] pb-10 text-center sm:px-6 sm:pt-[140px]" aria-labelledby="hero-title">
          <div aria-hidden="true" className="absolute inset-0 bg-[#111820]">
            {/* En la compu la foto va entera a lo ancho (sin recortar los costados) y se funde en grafito abajo;
                en el celular llena el fondo, centrada en el auto */}
            {/* eslint-disable-next-line @next/next/no-img-element -- foto de fondo de la portada */}
            <img src="/landing/portada-taller.jpg" alt="" fetchPriority="high" className="absolute inset-x-0 top-0 h-full w-full object-cover object-[50%_45%] lg:h-auto lg:[mask-image:linear-gradient(180deg,#000_70%,transparent)]" />
            <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_50%_230px,rgba(17,24,32,0.55),transparent_75%),linear-gradient(180deg,rgba(17,24,32,0.85)_0%,rgba(17,24,32,0.72)_38%,rgba(17,24,32,0.3)_66%,rgba(255,255,255,0.85)_90%,#fff_97%)]" />
          </div>
          <div className="relative">
            <p style={d(0)} className="rise-in mx-auto mb-6 inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">Para talleres, lubricentros y lavaderos</p>
            <h1 id="hero-title" style={d(60)} className="rise-in mx-auto max-w-5xl font-brand text-[2.4rem] font-bold leading-[1.03] tracking-[-0.045em] text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-[4.3rem]">
              Menos papeles<DotLight /><br /><span className="text-white">Más tiempo para los autos<DotLight /></span>
            </h1>
            <p style={d(120)} className="rise-in mx-auto mt-6 max-w-2xl text-lg font-medium text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.4)] sm:text-xl">Controlá clientes, vehículos, presupuestos, trabajos y cobros desde un solo lugar. Fácil de usar, desde tu celular o tu computadora.</p>
            <div style={d(180)} className="rise-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LButton href={SIGNUP} trial tone="light" className="w-full font-semibold sm:w-auto">Probar gratis 14 días</LButton>
              <LButton href="#como-funciona" tone="outlineLight" className="w-full bg-white/10 sm:w-auto">Ver cómo funciona</LButton>
            </div>
            <ul style={d(220)} className="rise-in mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.4)] [&_svg]:text-white">
              <Check>100% en la nube</Check>
              <Check>Te ayudamos a empezar</Check>
              <Check>Soporte por WhatsApp</Check>
            </ul>
          </div>

          {/* La escena: la compu grande con el Inicio de la app (captura real, datos de ejemplo) y el celular al costado */}
          <div data-escena data-reveal style={d(240)} className="relative mx-auto mt-10 max-w-[1120px] sm:mt-12 sm:px-10">
            <MacFrame src="/landing/inicio-compu.jpg" alt="celeria en una computadora: el Inicio con los autos que vienen hoy al taller, los pendientes, la plata de la semana y los proveedores" priority className="relative z-10" />
            <PhoneFrame src="/landing/inicio-celular.jpg" alt="celeria en un celular: el inicio con todo lo que hay que hacer hoy" className="absolute -right-1 bottom-[-4%] z-20 w-[26%] max-w-[13rem] sm:-right-2 xl:-right-10" />
            <HeroChips />
          </div>
        </section>

        {/* CONECTADO CON: los mensajes por WhatsApp, los cobros con Mercado Pago y la factura electrónica con ARCA */}
        <section aria-label="Conectado con" className="px-4 pt-16 sm:px-6 sm:pt-20">
          <div data-reveal className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-0">
            <div className="flex flex-col items-center gap-3 sm:flex-1">
              <p className="text-sm font-semibold text-[#5B6270]">Escribiles a tus clientes por</p>
              <span className="flex h-9 items-center gap-2 text-[#25D366]"><WhatsAppIcon className="size-8" /><span className="text-[1.6rem] leading-none font-semibold tracking-[-0.03em]">WhatsApp</span></span>
            </div>
            <span aria-hidden="true" className="hidden h-14 w-px bg-[#121212]/10 sm:block" />
            <div className="flex flex-col items-center gap-3 sm:flex-1">
              <p className="text-sm font-semibold text-[#5B6270]">Cobrá con</p>
              <Image src="/landing/logos/mercadopago.png" alt="Mercado Pago" width={142} height={37} className="h-9 w-auto" />
            </div>
            <span aria-hidden="true" className="hidden h-14 w-px bg-[#121212]/10 sm:block" />
            <div className="flex flex-col items-center gap-3 sm:flex-1">
              <p className="text-sm font-semibold text-[#5B6270]">Facturá electrónicamente con</p>
              <span className="flex h-9 items-center"><Image src="/landing/logos/arca.png" alt="ARCA" width={104} height={27} className="h-7 w-auto" /></span>
            </div>
          </div>
        </section>

        {/* 2. CÓMO FUNCIONA: una línea de pasos, simple */}
        <section id="como-funciona" className="scroll-mt-20 px-4 pt-20 pb-6 sm:px-6 sm:pt-28" aria-labelledby="como-title">
          <Title id="como-title" eyebrow="Cómo funciona" title="Escribís el nombre o la patente" accent="Y ves cómo va el auto" />
          <ol className="relative mx-auto grid max-w-6xl gap-8 md:grid-cols-4 md:gap-4">
            {/* La línea que une los pasos (en el celular va vertical, a la izquierda) */}
            <span aria-hidden="true" className="absolute top-6 bottom-6 left-6 w-0.5 bg-[#1f2933]/15 md:top-6 md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:h-0.5 md:w-auto" />
            {STEPS.map(([icon, t, x], i) => (
              <li key={t} data-reveal style={d(i * 110)} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-[#1f2933] text-white ring-8 ring-white">
                  {icon === "whatsapp" ? <WhatsAppIcon className="size-5" /> : <LIcon name={icon} className="size-5" />}
                </span>
                <span className="pt-1 md:pt-4">
                  <span className="block text-lg font-semibold">{t}</span>
                  <span className="mt-1 block text-balance text-[#5B6270]">{x}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. FUNCIONES: todo lo que tiene la app */}
        <section id="funciones" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24" aria-labelledby="funciones-title">
          <Title id="funciones-title" eyebrow="Todo lo que tiene" title="Más orden en tu taller" accent="Más clientes que vuelven" />
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
            <div data-reveal className="relative aspect-[6/5] overflow-hidden rounded-[24px] lg:aspect-auto">
              {/* El mecánico, con la tablet, le explica a la clienta qué tiene el auto */}
              <Image src="/landing/mecanico-clienta-2.jpg" alt="Un mecánico con una tablet le muestra a una clienta el motor de su auto en un taller moderno" fill sizes="(min-width: 1024px) 760px, 92vw" className="photo-tone object-cover object-[45%_50%] lg:object-[30%_50%]" />
            </div>
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:gap-y-7">
              {FEATURES.map(([icon, t, x], i) => (
                <li key={t} data-reveal style={d((i % 2) * 90)} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#eef0f2] text-[#1f2933]"><LIcon name={icon} className="size-5" /></span>
                  <span><span className="block text-lg leading-tight font-semibold">{t}</span><span className="mt-1 block leading-snug text-pretty text-[#5B6270]">{x}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* AVISOS DE SERVICE: los clientes vuelven */}
        <section id="service" className="scroll-mt-20 px-2 pb-6 sm:px-4" aria-labelledby="service-title">
          <div className="mx-auto grid max-w-[1240px] items-center gap-10 rounded-[28px] bg-[#eceef1] px-5 py-14 sm:rounded-[40px] sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <div data-reveal className="max-w-xl">
                <p className="mb-3 text-xs font-bold tracking-[0.16em] text-[#1f2933] uppercase">Avisos de service</p>
                <h2 id="service-title" className="font-brand text-[1.9rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[2.8rem]">Tus clientes vuelven<Dot /><br /><span className="text-[#1f2933]">celeria te avisa cuándo<Dot /></span></h2>
              </div>
              <ol className="mt-8 space-y-5">
                {SERVICE.map(([icon, t, x], i) => (
                  <li key={t} data-reveal style={d(i * 100)} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1f2933] text-white">{icon === "whatsapp" ? <WhatsAppIcon className="size-5" /> : <LIcon name={icon} className="size-5" />}</span>
                    <span><span className="block text-lg font-semibold">{t}</span><span className="mt-0.5 block text-[#5B6270]">{x}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            {/* El aviso en la app y el mensaje que le llega al cliente */}
            <div data-reveal style={d(150)} className="mx-auto w-full max-w-md">
              <div className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgb(16_24_40/0.1),0_14px_30px_-12px_rgb(17_24_32/0.22)]">
                <p className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1f2933]"><LIcon name="bell" className="size-4" /> Le toca el service</p>
                <div className="flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="block font-semibold">Carlos Romero</span>
                    <span className="block text-sm text-[#5B6270]">Chevrolet Onix · AC 712 RT</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-[#fcf4ee] px-2.5 py-1 text-xs font-semibold text-[#9e4f22]">En 10 días</span>
                </div>
                <span className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white"><WhatsAppIcon className="size-4" /> Avisar por WhatsApp</span>
              </div>
              <div className="mt-4 ml-auto max-w-[21rem] whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#DCF8C6] p-3.5 text-[15px] leading-snug shadow-[0_8px_24px_-12px_rgba(18,18,18,0.25)]">
                {SERVICE_MSG}
                <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#5B6270]">09:30 <span className="text-[#34B7F1]">✓✓</span></span>
              </div>
            </div>
          </div>
        </section>

        {/* ALTA DE CLIENTES: el cliente carga sus datos y los del auto (capturas reales, datos de ejemplo) */}
        <section id="clientes" className="scroll-mt-20 px-4 pt-14 sm:px-6 sm:pt-18" aria-labelledby="clientes-title">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div data-reveal className="order-last mx-auto flex w-full max-w-[30rem] items-start justify-center gap-4 sm:gap-6 lg:order-first">
              <PhoneFrame src="/landing/cedula-fotos.jpg" alt="El celular del cliente: el frente y el dorso de la cédula ya leídos, en verde, y la pregunta «¿Sos Carlos Romero?»" className="w-1/2" />
              <PhoneFrame src="/landing/cedula-lista.jpg" alt="Después de las fotos: el nombre, la patente y la marca ya completos" className="mt-10 w-1/2 sm:mt-14" />
            </div>
            <div>
              <div data-reveal className="max-w-xl">
                <p className="mb-3 text-xs font-bold tracking-[0.16em] text-[#1f2933] uppercase">Alta de clientes</p>
                <h2 id="clientes-title" className="text-balance font-brand text-[1.9rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[2.8rem]">El cliente carga sus propios datos<Dot /></h2>
              </div>
              <ol className="mt-8 space-y-5">
                {INTAKE.map(([icon, t, x], i) => (
                  <li key={t} data-reveal style={d(i * 100)} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1f2933] text-white">{icon === "whatsapp" ? <WhatsAppIcon className="size-5" /> : <LIcon name={icon} className="size-5" />}</span>
                    <span><span className="block text-lg font-semibold">{t}</span><span className="mt-0.5 block text-[#5B6270]">{x}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 4. PARA QUIÉN: los tres rubros principales */}
        <section className="px-4 py-20 sm:px-6 sm:py-24" aria-labelledby="quien-title">
          <Title id="quien-title" eyebrow="Para quién es" title="Hecho para tu rubro" text="Al empezar elegís tu rubro y celeria arranca con tus servicios ya cargados." />
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
            {KINDS.map((k, i) => (
              <div key={k.title} data-reveal style={d(i * 90)} className="relative aspect-[4/5] overflow-hidden rounded-[22px] sm:aspect-[3/4]">
                <Image src={k.src} alt={k.alt} fill sizes="(min-width: 640px) 33vw, 92vw" className="photo-tone object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
                  <h3 className="text-xl font-semibold">{k.title}</h3>
                  <p className="mt-1 text-sm text-white/80">{k.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. PRECIOS */}
        <section id="precios" className="scroll-mt-20 px-2 py-6 sm:px-4" aria-labelledby="precios-title">
          <div className="mx-auto max-w-[1240px] rounded-[28px] bg-[#eceef1] px-4 py-14 sm:rounded-[40px] sm:px-12 sm:py-16">
            <Title id="precios-title" eyebrow="Planes y precios" title="14 días gratis" text="Después, un precio fijo por mes. Lo dejás cuando quieras." />
            <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
              {(Object.keys(PLANS) as PlanCode[]).map((code, i) => {
                const plan = PLANS[code];
                const featured = code === "negocio";
                return (
                  <article key={code} data-reveal style={d(i * 110)} className={cn("flex flex-col rounded-3xl bg-white p-7", featured ? "border-2 border-[#1f2933] lg:-my-3 lg:py-10" : "shadow-[0_1px_3px_rgb(16_24_40/0.1),0_14px_30px_-12px_rgb(17_24_32/0.22)]")}>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-brand text-2xl font-bold">{plan.name}</h3>
                      {featured && <span className="rounded-full bg-[#1f2933] px-3 py-1 text-xs font-semibold text-white">Recomendado</span>}
                    </div>
                    <p className="mt-1 text-[#5B6270]">{plan.who}</p>
                    {/* El precio regular, tachado, arriba del precio de ahora */}
                    {plan.regular != null && <p className="mt-6 text-[15px] font-medium text-[#6B7280]"><span className="sr-only">Antes: </span><s>$ {plan.regular.toLocaleString("es-AR")}</s></p>}
                    <p className={cn("font-brand text-4xl font-bold tracking-tight", plan.regular != null ? "mt-0.5" : "mt-6")}>{plan.price == null ? "A cotizar" : `$ ${plan.price.toLocaleString("es-AR")}`}{plan.price != null && <span className="text-base font-medium text-[#6B7280]"> /mes</span>}</p>
                    <p className="text-sm text-[#5B6270]">{plan.users}</p>
                    <ul className="mt-6 mb-8 space-y-2.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2"><LIcon name="check" className="mt-0.5 size-5 shrink-0 text-[#16845B]" />{f}</li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      {plan.price == null ? (
                        <a href={WHATSAPP_EMPRESAS} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#121212]/20 px-6 font-medium hover:bg-[#F4F5F6]">
                          <WhatsAppIcon className="size-5" /> Hablemos
                        </a>
                      ) : (
                        <LButton href={SIGNUP} trial={code} tone={featured ? "blue" : "outline"} className="w-full">Probar gratis 14 días</LButton>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            <ul data-reveal className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[15px] text-[#5B6270]">
              <Check>14 días gratis</Check>
              <Check>Precio final en pesos argentinos</Check>
              <Check>Sin permanencia</Check>
              <Check>Acompañamiento inicial incluido</Check>
            </ul>
          </div>
        </section>

        {/* 6. CONFIANZA: acompañamiento, soporte y datos */}
        <section className="px-4 py-20 sm:px-6 sm:py-24" aria-labelledby="confianza-title">
          <Title id="confianza-title" eyebrow="No estás solo" title="Te acompañamos desde el primer día" />
          <ul className="mx-auto grid max-w-5xl gap-x-8 gap-y-8 sm:grid-cols-3">
            {TRUST.map(([icon, t, x], i) => (
              <li key={t} data-reveal style={d(i * 80)}>
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#eef0f2] text-[#1f2933]"><LIcon name={icon} className="size-5" /></span>
                <p className="mt-3 text-lg font-semibold">{t}</p>
                <p className="mt-1 text-[#5B6270]">{x}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. PREGUNTAS */}
        <section id="preguntas" className="scroll-mt-20 px-4 pb-20 sm:px-6" aria-labelledby="faq-title">
          <Title id="faq-title" eyebrow="Preguntas frecuentes" title="Lo que nos suelen preguntar" />
          <div data-reveal className="mx-auto max-w-3xl border-t border-[#121212]/10">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-[#121212]/10">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F4F5F6] text-lg leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 text-[#5B6270]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 8. CIERRE: probarlo */}
        <section className="px-4 pb-24 sm:px-6 sm:pb-10" aria-labelledby="cierre-title">
          <div className="mx-auto grid max-w-[1080px] gap-9 rounded-[28px] bg-[#eceef1] px-5 pt-6 pb-12 text-center sm:rounded-[40px] sm:px-8">
            <div data-reveal className="relative mx-auto aspect-video w-full max-w-[700px] overflow-hidden rounded-[22px]">
              <BgVideo src="/landing/cierre.mp4" poster="/landing/cierre.jpg" className="photo-tone absolute inset-0 size-full object-cover" />
            </div>
            <div data-reveal>
              <h2 id="cierre-title" className="font-brand text-[1.9rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[2.8rem]">
                Probalo 14 días gratis<Dot /><br /><span className="text-[#1f2933]">Con tus autos de verdad<Dot /></span>
              </h2>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <LButton href={SIGNUP} trial tone="blue" className="w-full sm:w-auto">Probar gratis 14 días</LButton>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#121212]/20 bg-white px-6 font-medium hover:bg-[#F4F5F6] sm:w-auto">
                  <WhatsAppIcon className="size-5 text-[#25D366]" /> Hablemos por WhatsApp
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#5B6270]">
                <Check>100% en la nube</Check>
                <Check>Te ayudamos a empezar</Check>
                <Check>Soporte por WhatsApp</Check>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {/* "Probar gratis" abre el formulario; el pedido les llega a launa */}
      <TrialDialog />

      {/* En el celular: la prueba gratis siempre a mano, abajo (con el WhatsApp al lado) */}
      <div className="glass-float fixed inset-x-[10px] bottom-[max(10px,calc(env(safe-area-inset-bottom,0px)-10px))] z-40 flex gap-2 rounded-full p-[6px] sm:hidden">
        <LButton href={SIGNUP} trial tone="blue" className="flex-1">Probar gratis 14 días</LButton>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Hablemos por WhatsApp" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="size-6" /></a>
      </div>

      {/* En la compu: consultas por WhatsApp, abajo a la derecha. De vidrio como la barra de arriba: cambia con lo que tiene
          atrás (data-over, movimiento.tsx) */}
      <div data-whatsapp data-over="foto" className="fixed right-6 bottom-6 z-40 hidden sm:block">
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hablemos por WhatsApp"
        className="glass-pill glass-talk flex min-h-12 items-center gap-2 rounded-full py-2 pr-4 pl-2 font-semibold transition-transform hover:scale-105"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="size-5" /></span>
        <span className="pill-ink text-sm text-[#121212]">Hablemos por WhatsApp</span>
      </a>
      </div>
    </div>
  );
}

/** Arriba: logo, menú (en el celular, desplegable), Entrar y Probar gratis. */
function Header() {
  return (
    // No ocupa lugar (el margen de abajo la descuenta): la portada empieza arriba de todo y deja el espacio. En la compu va
    // de punta a punta, con el logo a la izquierda y los botones a la derecha
    <header data-over="foto" className="pointer-events-none sticky top-0 z-30 mb-[-70px] h-[70px] px-[10px] pt-2 sm:mb-[-80px] sm:h-[80px] sm:px-6 sm:pt-3">
      <div className="glass-pill pointer-events-auto flex h-[60px] items-center justify-between gap-4 rounded-full pr-[9px] pl-[22px] sm:h-[66px] sm:pr-[14px] sm:pl-7">
        <div className="flex items-center gap-9">
          <a href="/" aria-label="celeria, inicio" className="flex flex-col items-start"><Logo /></a>
          <nav aria-label="Secciones" className="hidden items-center gap-7 text-sm font-medium text-[#33363e] lg:flex">
            {NAV.map(([href, label]) => <a key={href} href={href} className="pill-ink hover:underline hover:underline-offset-4">{label}</a>)}
          </nav>
        </div>
        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-2 sm:flex">
            <a href="/login" className="pill-ink px-3 text-sm font-semibold hover:underline hover:underline-offset-4">Entrar</a>
            <LButton href={SIGNUP} trial tone="blue" className="pill-cta min-h-10 px-4 text-sm">Probar gratis</LButton>
          </div>
          <MobileMenu>
            {NAV.map(([href, label]) => <a key={href} href={href} className="flex min-h-11 items-center rounded-lg px-3 font-medium hover:bg-[#F4F5F6]">{label}</a>)}
            <div className="mt-2 border-t border-[#121212]/8 pt-2 sm:hidden">
              <a href="/login" className="flex min-h-11 items-center rounded-lg px-3 font-medium hover:bg-[#F4F5F6]">Entrar</a>
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="px-4 pt-14 pb-28 sm:px-6 sm:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-[#5B6270]">Software de gestión para negocios automotores. Funciona en el navegador, desde el celular o la computadora.</p>
          <p className="mt-3 text-sm text-[#5B6270]">Aplicación desarrollada por <a href="https://www.launa.com.ar" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1f2933] hover:underline">launa.</a></p>
        </div>
        <nav aria-label="Producto" className="text-sm">
          <p className="mb-3 font-semibold">Producto</p>
          <ul className="space-y-2 text-[#5B6270]">
            <li><a href="#como-funciona" className="hover:text-[#121212]">Cómo funciona</a></li>
            <li><a href="#funciones" className="hover:text-[#121212]">Funciones</a></li>
            <li><a href="#precios" className="hover:text-[#121212]">Precios</a></li>
            <li><a href="#preguntas" className="hover:text-[#121212]">Preguntas frecuentes</a></li>
            <li><a href="/login" className="hover:text-[#121212]">Ingresar</a></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 font-semibold">Contacto y legales</p>
          <ul className="space-y-2 text-[#5B6270]">
            <li><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#121212]"><WhatsAppIcon className="size-4" /> WhatsApp: 11 7301-9000</a></li>
            <li><a href="/terminos" className="hover:text-[#121212]">Términos y condiciones</a></li>
            <li><a href="/privacidad" className="hover:text-[#121212]">Política de privacidad</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
