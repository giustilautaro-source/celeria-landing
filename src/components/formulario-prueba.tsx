"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { buildWhatsApp, capitalizeWords, clean, COUNTRIES, missingInTrial, TRIAL_BUSINESS_TYPES, TRIAL_TEAM_SIZES, TRIAL_TOOLS, trialMessage, type TrialRequest } from "@/lib/prueba";
import { cn } from "@/lib/cn";

/** WhatsApp de launa: si el envío falla, que nos escriba con todo ya puesto */
const LAUNA_WA = "5491173019000";
const PLAN_NAMES: Record<string, string> = { basico: "Básico", negocio: "Negocio", empresa: "Empresa" };

const Check = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("fill-none stroke-current stroke-[3.2] [stroke-linecap:round] [stroke-linejoin:round]", className)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const INPUT = "w-full rounded-xl border border-[#121212]/12 bg-[#F6F7F9] px-3.5 py-3 text-base text-[#121212] transition placeholder:text-[#8A919C] hover:border-[#121212]/25 focus:border-[#1f2933] focus:bg-white focus:shadow-[0_0_0_3px_rgba(31,41,51,0.12)] focus:outline-none";

function Label({ children, optional = false, htmlFor }: { children: ReactNode; optional?: boolean; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="text-[13px] font-bold text-[#121212]">
      {children}{optional && <span className="font-medium text-[#8A919C]"> (opcional)</span>}
    </label>
  );
}

function Group({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mb-3 rounded-[18px] border border-[#121212]/8 bg-white px-3.5 pt-3.5 pb-4 shadow-[0_1px_2px_rgba(17,24,32,0.04)] sm:px-[18px] sm:pt-4 sm:pb-[18px]">
      <h3 className="mb-3.5 flex items-center gap-2.5 text-[15px] font-bold text-[#121212]">
        <span className="flex size-6 items-center justify-center rounded-full bg-[#EFE9FF] text-[13px] font-extrabold text-[#5B3FC4]">{n}</span>
        {title}
      </h3>
      <div className="grid gap-3.5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

const EMPTY = { name: "", country: "ar", phone: "", email: "", businessName: "", businessType: "", teamSize: "", location: "", tools: [] as string[], plan: "", needs: "", web: "" };

/**
 * "Probar gratis": los botones con data-prueba de la página de inicio
 * abren este formulario en vez de ir a crear la cuenta. El pedido les llega a launa al Panel de launa y al celular,
 * y le escriben por WhatsApp para ayudarlo a empezar. Sin JavaScript, el botón sigue yendo a crear la cuenta.
 */
export function TrialDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [v, setV] = useState(EMPTY);
  const [error, setError] = useState<{ text: string; wa?: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [doneTo, setDoneTo] = useState<string | null>(null);

  // Cualquier botón con data-prueba (y, si viene de un plan, data-plan) abre la ventana. En la fase de captura: antes
  // de que el link navegue
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement | null)?.closest?.<HTMLElement>("[data-prueba]");
      const dlg = ref.current;
      if (!b || !dlg || typeof dlg.showModal !== "function" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      setDoneTo(null);
      setError(null);
      const plan = b.dataset.plan;
      if (plan) setV((x) => ({ ...x, plan }));
      dlg.showModal();
      // En el celular no se abre el teclado de golpe: el foco va a la ventana
      requestAnimationFrame(() => {
        if (window.matchMedia("(min-width: 640px)").matches) formRef.current?.querySelector<HTMLInputElement>("[name=name]")?.focus();
        else formRef.current?.focus();
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const close = () => ref.current?.close();
  const set = (k: keyof typeof EMPTY) => (e: { currentTarget: { value: string } }) => {
    const value = e.currentTarget.value;
    setV((x) => ({ ...x, [k]: k === "name" || k === "businessName" || k === "location" ? capitalizeWords(value) : value }));
  };
  const toggleTool = (t: string) => setV((x) => ({ ...x, tools: x.tools.includes(t) ? x.tools.filter((y) => y !== t) : [...x.tools, t] }));
  const ar = v.country === "ar";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const req: TrialRequest = {
      name: capitalizeWords(clean(v.name, 80)), whatsapp: buildWhatsApp(v.country, v.phone), email: clean(v.email, 200),
      businessName: capitalizeWords(clean(v.businessName, 80)), businessType: v.businessType, teamSize: v.teamSize,
      location: capitalizeWords(clean(v.location, 120)), tools: v.tools, plan: PLAN_NAMES[v.plan] ?? "", needs: clean(v.needs, 600),
    };
    // Con algo escrito en el WhatsApp pero mal, "Revisá"; vacío, "Falta"
    const missing = missingInTrial({ ...req, whatsapp: req.whatsapp || (clean(v.phone, 30) ? "x" : "") });
    if (missing) {
      setError({ text: missing.text });
      const name = missing.field === "whatsapp" ? "phone" : missing.field;
      formRef.current?.querySelector<HTMLElement>(`[name=${name}]`)?.focus();
      return;
    }
    setError(null);
    setSending(true);
    const wa = `https://wa.me/${LAUNA_WA}?text=${encodeURIComponent(trialMessage(req))}`;
    try {
      // Lo recibe la app de celeria (mismo dominio): lo guarda y avisa. En la vista previa de este proyecto no existe
      const res = await fetch("/api/prueba", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...req, web: v.web }) });
      const r = (await res.json().catch(() => null)) as { ok?: true; error?: string } | null;
      if (!r?.ok) setError({ text: r?.error ?? "No se pudo enviar.", wa });
      else {
        setDoneTo(req.whatsapp);
        setV(EMPTY);
        ref.current?.scrollTo({ top: 0 });
      }
    } catch {
      setError({ text: "No se pudo enviar.", wa });
    } finally {
      setSending(false);
    }
  };

  const done = doneTo !== null;
  return (
    <dialog
      ref={ref}
      aria-labelledby="prueba-titulo"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      className={cn(
        "m-auto max-h-[calc(100dvh-32px)] overflow-auto rounded-3xl bg-[#F6F7F9] p-0 text-[#121212] shadow-[0_30px_80px_-20px_rgba(17,24,32,0.5)] backdrop:bg-[#111820]/55 backdrop:backdrop-blur-[3px]",
        done
          ? "w-[min(440px,calc(100vw-32px))]"
          : "w-[min(580px,calc(100vw-32px))] max-sm:h-dvh max-sm:max-h-dvh max-sm:w-screen max-sm:max-w-none max-sm:rounded-none",
      )}
    >
      <form ref={formRef} onSubmit={submit} noValidate tabIndex={-1} className="relative outline-none">
        {!done && (
          <>
            <button type="button" onClick={close} aria-label="Cerrar" className="absolute top-4 right-4 z-10 flex size-[38px] items-center justify-center rounded-full border border-white/35 bg-white/12 text-[22px] leading-none text-white hover:bg-white/24">&times;</button>
            {/* Arriba, una franja en los colores de celeria (grafito, con un brillo violeta) y tres ventajas */}
            <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0d1218_0%,#1f2933_60%,#2c3a48_100%)] px-5 pt-6 pb-[22px] text-white sm:px-8 sm:pt-[30px] sm:pb-[26px]">
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 size-60 rounded-full bg-[radial-gradient(circle,rgba(185,156,255,0.38),rgba(185,156,255,0)_70%)]" />
              <span className="mb-3 inline-block rounded-full border border-[#B99CFF]/40 bg-[#B99CFF]/15 px-3 py-[5px] text-xs font-bold tracking-[0.04em] text-[#D6C6FF] uppercase">Prueba gratis</span>
              <h2 id="prueba-titulo" className="mr-11 mb-2 font-brand text-2xl leading-[1.15] font-bold tracking-[-0.02em] sm:text-[28px]">
                Probá celeria gratis 14 días<span className="text-[#B99CFF]">.</span>
              </h2>
              <p className="text-[15px] leading-normal text-white/80">Contanos de tu negocio y te ayudamos a dejar la cuenta lista para empezar.</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {["Te escribimos en el día", "Te ayudamos a empezar", "14 días sin cargo"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5 text-[13px] font-semibold">
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#B99CFF] text-[#1f2933]"><Check className="size-3" /></span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        <div className={cn(done ? "px-7 pt-8 pb-7" : "px-3.5 pt-3.5 pb-[22px] sm:px-6 sm:pt-5 sm:pb-6")}>
          {done ? (
            <div className="px-2 pt-3.5 pb-1 text-center">
              <span className="mb-3 inline-flex size-16 items-center justify-center rounded-full bg-[#E7F5EE] text-[#16845B]"><Check className="size-8 stroke-[3]" /></span>
              <h3 className="mb-2 font-brand text-2xl font-bold tracking-[-0.02em]">¡Listo!</h3>
              <p className="mx-auto mb-3 max-w-[400px] text-[15px] leading-normal text-[#5B6270]">
                Recibimos tus datos. Te escribimos por WhatsApp en el día{doneTo ? <> al <span className="whitespace-nowrap">{doneTo}</span></> : null} para ayudarte a empezar.
              </p>
              <button type="button" onClick={close} className="mt-1.5 inline-flex min-h-12 items-center justify-center rounded-full border border-[#121212]/20 bg-white px-6 font-medium hover:bg-[#F4F5F6]">Cerrar</button>
            </div>
          ) : (
            <>
              <Group n={1} title="Sobre vos">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="prueba-nombre">Tu nombre</Label>
                  <input id="prueba-nombre" name="name" value={v.name} onChange={set("name")} autoComplete="name" autoCapitalize="words" placeholder="Nombre y apellido" className={INPUT} />
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="prueba-wa">Tu WhatsApp</Label>
                  <div className="flex gap-2">
                    <select aria-label="Código del país" value={v.country} onChange={set("country")} className={cn(INPUT, "!w-auto shrink-0 pr-8")}>
                      {COUNTRIES.map((c) => <option key={c.code} value={c.code} title={c.name}>{c.flag} +{c.dial}</option>)}
                    </select>
                    <input id="prueba-wa" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" value={v.phone} onChange={set("phone")}
                      placeholder={ar ? "11 5555 1234" : "Número con código de área"} className={cn(INPUT, "min-w-0 flex-1")} />
                  </div>
                  <small className="text-xs text-[#8A919C]">{ar ? "Código de área y número, sin el 0 ni el 15." : "Sin el código del país: ya está elegido a la izquierda."}</small>
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="prueba-mail" optional>Tu mail</Label>
                  <input id="prueba-mail" name="email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={set("email")} placeholder="Para mandarte el link de tu cuenta" className={INPUT} />
                </div>
              </Group>

              <Group n={2} title="Tu negocio">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="prueba-negocio" optional>Nombre del negocio</Label>
                  <input id="prueba-negocio" name="businessName" value={v.businessName} onChange={set("businessName")} autoComplete="organization" autoCapitalize="words" placeholder="Ej.: Taller El Pistón" className={INPUT} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="prueba-tipo">¿Qué es?</Label>
                  <select id="prueba-tipo" name="businessType" value={v.businessType} onChange={set("businessType")} className={INPUT}>
                    <option value="">Elegí…</option>
                    {TRIAL_BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="prueba-equipo">¿Cuántos trabajan?</Label>
                  <select id="prueba-equipo" name="teamSize" value={v.teamSize} onChange={set("teamSize")} className={INPUT}>
                    <option value="">Elegí…</option>
                    {TRIAL_TEAM_SIZES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="prueba-donde">¿Dónde está?</Label>
                  <input id="prueba-donde" name="location" value={v.location} onChange={set("location")} autoCapitalize="words" placeholder="Barrio o ciudad, y provincia" className={INPUT} />
                </div>
              </Group>

              <Group n={3} title="Cómo trabajás">
                <fieldset className="flex flex-col gap-1.5 sm:col-span-2">
                  <legend className="mb-1.5 text-[13px] font-bold">¿Cómo lo llevás hoy?</legend>
                  <div className="flex flex-wrap gap-2">
                    {TRIAL_TOOLS.map((t) => {
                      const on = v.tools.includes(t);
                      return (
                        <button key={t} type="button" aria-pressed={on} onClick={() => toggleTool(t)}
                          className={cn("inline-flex items-center gap-1.5 rounded-full border px-3.5 py-[9px] text-sm font-semibold transition",
                            on ? "border-[#1f2933] bg-[#1f2933] text-white" : "border-[#121212]/20 bg-white text-[#5B6270] hover:border-[#121212]/40")}>
                          {on && <Check className="size-3.5" />}{t}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="prueba-plan">Plan</Label>
                  <select id="prueba-plan" name="plan" value={v.plan} onChange={set("plan")} className={INPUT}>
                    <option value="">Todavía no sé</option>
                    <option value="basico">Básico (1 usuario)</option>
                    <option value="negocio">Negocio (hasta 5 usuarios)</option>
                    <option value="empresa">Empresa (los usuarios que necesites)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="prueba-resolver" optional>¿Qué te gustaría resolver?</Label>
                  <textarea id="prueba-resolver" name="needs" rows={3} value={v.needs} onChange={set("needs")} maxLength={600}
                    placeholder="Ej.: no sé bien quién me debe, se me pierden los presupuestos, quiero que los clientes vuelvan al service…" className={cn(INPUT, "min-h-[84px] resize-y")} />
                </div>
              </Group>

              {/* Solo lo llena un robot */}
              <label aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">Web <input name="web" tabIndex={-1} autoComplete="off" value={v.web} onChange={set("web")} /></label>

              {error && (
                <p role="alert" className="mt-0.5 rounded-xl bg-[#FFF4E5] px-3.5 py-2.5 text-sm font-semibold text-[#9A5B00]">
                  {error.text}
                  {error.wa && <> Probá de nuevo o <a href={error.wa} target="_blank" rel="noopener noreferrer" className="font-bold text-[#7A4700] hover:text-[#5C3500]">escribinos por WhatsApp</a>.</>}
                </p>
              )}
              <button type="submit" disabled={sending}
                className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#1f2933] px-6 text-base font-semibold text-white transition-colors hover:bg-[#111820] disabled:opacity-70">
                {sending ? "Enviando…" : "Pedir mi prueba gratis"}
                {!sending && <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-[2.4] [stroke-linecap:round] [stroke-linejoin:round]"><path d="M5 12h14M13 6l6 6-6 6" /></svg>}
              </button>
              <p className="mt-2.5 text-center text-[13px] text-[#5B6270]">Te escribimos por WhatsApp en el día para ayudarte a empezar.</p>
              <p className="mt-1.5 text-center text-xs text-[#8A919C]">Usamos estos datos solo para contactarte por tu prueba. Más en <a href="/privacidad" target="_blank" rel="noopener" className="font-semibold text-[#5B6270] hover:text-[#121212]">Privacidad</a>.</p>
            </>
          )}
        </div>
      </form>
    </dialog>
  );
}
