"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Crown, Layers3, Sparkles } from "lucide-react";
import { ORDEM_PLANOS, PLANOS } from "@/lib/planos/catalogo";

const visual = {
  BASICO: { icon: Layers3, label: "Operação essencial", surface: "bg-white border-[#dbe5df]", header: "bg-[#edf5ef] text-[#174b31]", tag: "bg-white text-[#28513a]", button: "bg-[#174b31] text-white hover:bg-[#103c26]" },
  PRO: { icon: Sparkles, label: "Mais recursos", surface: "bg-white border-[#76aa8b]", header: "bg-[#12462e] text-white", tag: "bg-[#d8efdf] text-[#12462e]", button: "bg-[#176f3c] text-white hover:bg-[#115b31]" },
  PREMIUM: { icon: Crown, label: "Gestão completa", surface: "bg-white border-[#d8c59c]", header: "bg-[#21362b] text-white", tag: "bg-[#f7e6bc] text-[#493714]", button: "bg-[#243d30] text-white hover:bg-[#152c20]" },
} as const;

export default function PlanosCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const last = ORDEM_PLANOS.length - 1;

  function select(index: number) {
    const next = Math.max(0, Math.min(last, index));
    const viewport = track.current;
    const card = cards.current[next];
    if (!viewport || !card) return;
    const left = viewport.scrollLeft + card.getBoundingClientRect().left - viewport.getBoundingClientRect().left - (viewport.clientWidth - card.clientWidth) / 2;
    viewport.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    setActive(next);
  }

  function sync() {
    const viewport = track.current;
    if (!viewport) return;
    const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
    let nearest = 0;
    let distance = Infinity;
    cards.current.forEach((card, index) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const diff = Math.abs(rect.left + rect.width / 2 - center);
      if (diff < distance) { nearest = index; distance = diff; }
    });
    setActive(nearest);
  }

  return (
    <section aria-label="Planos de assinatura" aria-roledescription="carrossel" className="mx-auto w-full min-w-0 max-w-[1120px]">
      <div className="mx-auto grid w-full max-w-[420px] grid-cols-3 gap-1 rounded-[17px] border border-[#dce7df] bg-white/80 p-1.5">
        {ORDEM_PLANOS.map((codigo, index) => (
          <button type="button" key={codigo} aria-pressed={active === index} onClick={() => select(index)} className={`min-h-11 min-w-0 rounded-[12px] px-1 text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176f3c] sm:text-sm ${active === index ? "bg-[#174b31] text-white shadow-sm" : "text-[#43594b] hover:bg-[#edf5ef]"}`}>
            {PLANOS[codigo].nome}
          </button>
        ))}
      </div>
      <div ref={track} onScroll={sync} tabIndex={0} onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); select(active + (event.key === "ArrowRight" ? 1 : -1)); }
        if (event.key === "Home" || event.key === "End") { event.preventDefault(); select(event.key === "Home" ? 0 : last); }
      }} aria-label="Deslize ou use as setas para comparar" className="flex w-full snap-x snap-mandatory items-stretch gap-3 overflow-x-auto overscroll-x-contain px-[max(8px,calc((100%_-_390px)/2))] pb-5 pt-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:pt-7 focus-visible:outline-2 focus-visible:outline-[#176f3c]">
        {ORDEM_PLANOS.map((codigo, index) => {
          const plano = PLANOS[codigo];
          const v = visual[codigo];
          const Icon = v.icon;
          return (
            <article key={codigo} ref={node => { cards.current[index] = node; }} aria-label={`${index + 1} de ${ORDEM_PLANOS.length}: ${plano.nome}`} className={`flex w-[min(100%,390px)] min-w-0 shrink-0 snap-center flex-col overflow-hidden rounded-[24px] border shadow-[0_8px_20px_rgba(18,65,39,.08)] ${v.surface}`}>
              <div className={`flex min-h-[198px] flex-col p-5 sm:min-h-[220px] sm:p-6 ${v.header}`}>
                <div className="flex min-h-11 items-center justify-between gap-2">
                  <div className="grid size-11 shrink-0 place-items-center rounded-[14px] border border-current/15 bg-white/15"><Icon size={23} strokeWidth={1.7}/></div>
                  <span className={`rounded-full px-2.5 py-1.5 text-[10px] font-bold leading-tight sm:text-[11px] ${v.tag}`}>{v.label}</span>
                </div>
                <h2 className="mt-4 text-[29px] font-extrabold leading-tight tracking-[-.045em] sm:text-[34px]">{plano.nome}</h2>
                <p className="mt-2 text-[13px] font-medium leading-relaxed sm:text-sm">{plano.descricao}</p>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="min-h-[45px] text-[12px] leading-5 text-[#506357] sm:min-h-[48px] sm:text-[13px]">{plano.publico}</p>
                <div className="my-4 h-px bg-[#e5ece7]"/>
                <h3 className="text-[11px] font-bold uppercase tracking-[.12em] text-[#486150]">O que está incluído</h3>
                <ul className="mt-4 flex-1 space-y-3">
                  {plano.recursos.map(recurso => (
                    <li key={recurso} className="flex items-start gap-2.5 text-[13px] leading-5 text-[#273f30] sm:text-sm">
                      <span className="mt-0.5 grid size-[19px] shrink-0 place-items-center rounded-full bg-[#e8f4eb] text-[#176f3c]"><Check size={13} strokeWidth={2.5}/></span><span className="min-w-0">{recurso}</span>
                    </li>
                  ))}
                </ul>
                <a href="https://talsofthouse.com.br" target="_blank" rel="noopener noreferrer" aria-label={`Consultar contratação do plano ${plano.nome}`} className={`mt-6 flex min-h-12 items-center justify-center gap-2 rounded-[13px] px-3 text-center text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176f3c] ${v.button}`}>Consultar contratação <ArrowRight size={16} className="shrink-0"/></a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-4">
        <button type="button" aria-label="Plano anterior" disabled={active === 0} onClick={() => select(active - 1)} className="grid size-11 place-items-center rounded-full border border-[#d8e5db] bg-white text-[#174b31] disabled:cursor-default disabled:opacity-35 hover:bg-[#edf5ef] focus-visible:outline-2 focus-visible:outline-[#176f3c]"><ChevronLeft size={20}/></button>
        <div className="flex items-center gap-1" aria-label="Posição no carrossel">
          {ORDEM_PLANOS.map((codigo,index) => <button key={codigo} type="button" aria-label={`Ir para ${PLANOS[codigo].nome}`} aria-current={active === index ? "true" : undefined} onClick={() => select(index)} className="grid h-11 min-w-8 place-items-center rounded-md px-1 focus-visible:outline-2 focus-visible:outline-[#176f3c]"><span className={`h-2 rounded-full transition-all ${active === index ? "w-6 bg-[#176f3c]" : "w-2 bg-[#b8cabd]"}`}/></button>)}
        </div>
        <button type="button" aria-label="Próximo plano" disabled={active === last} onClick={() => select(active + 1)} className="grid size-11 place-items-center rounded-full border border-[#d8e5db] bg-white text-[#174b31] disabled:cursor-default disabled:opacity-35 hover:bg-[#edf5ef] focus-visible:outline-2 focus-visible:outline-[#176f3c]"><ChevronRight size={20}/></button>
      </div>
      <p aria-live="polite" className="mt-2 text-center text-xs text-[#526858]">{active + 1} de {ORDEM_PLANOS.length} · {PLANOS[ORDEM_PLANOS[active]].nome}</p>
    </section>
  );
}
