"use client";

import { useEffect } from "react";

/**
 * Movimiento de la página de inicio, sin librerías:
 * - `data-reveal`: aparece (sube y se aclara) cuando entra en pantalla. Con
 *   `style={{ "--d": "120ms" }}` se escalona (tarjetas una atrás de la otra).
 *   Nunca queda nada escondido: se vigilan también los que se agregan después,
 *   y lo que ya está en pantalla o más arriba se muestra igual.
 * - `data-scroll`: recibe `--p` de 0 a 1 según cuánto se bajó mientras pasa por
 *   la pantalla; el CSS lo usa para inclinar, mover o dibujar. Con
 *   `data-scroll="top"` el 0→1 son los primeros 420 px de la página (la portada).
 * Si la persona pidió menos movimiento en su teléfono o compu, no se anima nada.
 */
export function LandingMotion() {
  // La barra de arriba: sobre la foto va casi transparente con letras blancas; cuando le llega la pantalla de la compu
  // (blanca) o el resto de la página, blanca con letras oscuras (los tres estados están en .glass-pill, globals.css).
  // El WhatsApp de abajo a la derecha hace lo mismo: la foto se aclara hacia el final de la portada, y ahí pasa a oscuro
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>("header[data-over]");
    const scene = document.querySelector<HTMLElement>("[data-escena]");
    if (!bar || !scene) return;
    const talk = document.querySelector<HTMLElement>("[data-whatsapp]");
    const cover = scene.closest("section");
    const update = () => {
      if (talk && cover) {
        const { bottom } = talk.getBoundingClientRect();
        const photo = cover.getBoundingClientRect();
        if (bottom > photo.top + photo.height * 0.7) talk.removeAttribute("data-over");
        else talk.dataset.over = bottom < scene.getBoundingClientRect().top ? "foto" : "titulo";
      }
      const over = scene.getBoundingClientRect().top > bar.getBoundingClientRect().bottom + 24;
      if (!over) bar.removeAttribute("data-over");
      else bar.dataset.over = window.scrollY > 8 ? "titulo" : "foto";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      bar.dataset.over = "foto";
      if (talk) talk.dataset.over = "foto";
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __movimiento?: boolean }).__movimiento = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.removeAttribute("data-motion");
      return;
    }
    root.setAttribute("data-motion", "");

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            reveal.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    // Los que ya están y los que aparezcan después (si la página se vuelve a dibujar, también)
    const watch = (root: ParentNode) => root.querySelectorAll?.("[data-reveal]:not([data-in])").forEach((el) => reveal.observe(el));
    watch(document);
    const added = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]:not([data-in])")) reveal.observe(n);
          watch(n);
        });
      }
    });
    added.observe(document.body, { childList: true, subtree: true });
    // Por las dudas: lo que ya quedó arriba de la pantalla (se pasó de largo), se muestra igual
    const passed = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.setAttribute("data-in", "");
      });
    };
    const passedTimer = window.setInterval(passed, 1200);

    const scrollers = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of scrollers) {
        let p: number;
        if (el.dataset.scroll === "top") {
          p = window.scrollY / 420;
        } else {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          p = (vh - r.top) / (vh + r.height);
        }
        const v = Math.min(1, Math.max(0, p));
        el.style.setProperty("--p", v.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      reveal.disconnect();
      added.disconnect();
      window.clearInterval(passedTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

/**
 * Se corre antes de que se pinte la página: marca que hay movimiento, así lo que
 * aparece al bajar ya arranca escondido (sin parpadeo). Es un atributo y no una
 * clase: React no se queja de que <html> cambió antes de cargar. Si por algo el código
 * de la página no carga en 4 segundos, se saca la marca y se ve todo igual.
 */
export const MOTION_BOOT = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.setAttribute('data-motion','');setTimeout(function(){if(!window.__movimiento)d.removeAttribute('data-motion')},4000)}catch(e){}})();`;
