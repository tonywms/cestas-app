import Link from "next/link";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import PlanosCarousel from "./PlanosCarousel";

export const metadata = {
  title: "Planos Cestas APP | Básico, Pro e Premium",
  description: "Conheça as soluções de gestão de cestas básicas para cada etapa de crescimento da sua operação.",
};

export default function PlanosPage() {
  return (
    <main className="min-h-screen min-w-0 bg-[radial-gradient(ellipse_at_top,#e0eee4_0%,#f6f9f6_42%,#f6f9f6_100%)] text-[#102619]">
      <div className="mx-auto w-full max-w-[1240px] px-3 pb-10 pt-4 sm:px-6 sm:pt-6 lg:px-10">
        <header className="flex items-center justify-between gap-2 border-b border-[#dce7de] pb-4">
          <Link href="/" className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-2 text-[13px] font-bold text-[#174b31] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#176f3c] sm:px-3 sm:text-sm">
            <ArrowLeft size={18} className="shrink-0"/> <span>Voltar</span>
          </Link>
          <div className="min-w-0 text-right">
            <p className="text-[14px] font-extrabold leading-tight tracking-tight text-[#174b31] sm:text-[16px]">CESTAS APP</p>
            <p className="mt-0.5 text-[9px] font-semibold tracking-[.12em] text-[#53685a] sm:text-[10px]">TAL SOFTHOUSE</p>
          </div>
        </header>
        <section className="mx-auto max-w-[660px] px-1 pb-7 pt-8 text-center sm:pb-9 sm:pt-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#cde3d2] bg-white/80 px-3 py-1.5 text-[11px] font-bold text-[#176f3c]">
            <Sparkles size={14}/> Uma plataforma. Três planos.
          </p>
          <h1 className="mx-auto mt-4 max-w-[620px] text-[clamp(28px,5vw,48px)] font-extrabold leading-[1.13] tracking-[-.045em] text-[#123c28]">
            A gestão certa para <span className="text-[#237546]">cada fase do seu negócio.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[490px] text-[13px] leading-relaxed text-[#4a6051] sm:text-[15px]">
            Escolha o plano que acompanha sua operação, do controle diário à gestão executiva.
          </p>
        </section>
        <PlanosCarousel />
        <aside className="mx-auto mt-8 flex max-w-[760px] items-start gap-3 rounded-[18px] border border-[#dce7df] bg-white/80 p-4 sm:mt-10 sm:p-5">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e7f2e9] text-[#176f3c]"><ShieldCheck size={22}/></div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[#234a32]">A mesma plataforma, em todos os planos</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#506357] sm:text-[13px]">Segurança e isolamento de dados em todos os planos. Preços, usuários e condições comerciais são definidos em proposta.</p>
          </div>
        </aside>
        <footer className="mt-7 text-center text-[11px] font-medium text-[#607267]">Desenvolvido por <strong className="font-extrabold tracking-[.08em] text-[#174b31]">TAL SOFTHOUSE</strong></footer>
      </div>
    </main>
  );
}
