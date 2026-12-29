"use client";

import type { ReactNode } from "react";

/** Menú del celular: se despliega tocando las tres rayitas y se cierra al elegir una sección. */
export function MobileMenu({ children }: { children: ReactNode }) {
  return (
    <details className="relative lg:hidden">
      <summary aria-label="Menú" className="pill-ink flex size-11 cursor-pointer list-none items-center justify-center rounded-lg hover:bg-[#F4F5F6] [&::-webkit-details-marker]:hidden">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true" className="size-6"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </summary>
      <nav
        aria-label="Secciones"
        onClick={(e) => { if ((e.target as HTMLElement).closest("a")) e.currentTarget.closest("details")?.removeAttribute("open"); }}
        className="absolute right-0 mt-4 w-64 rounded-xl border border-[#121212]/10 bg-white p-2 text-[#121212] shadow-lg"
      >
        {children}
      </nav>
    </details>
  );
}
