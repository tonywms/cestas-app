import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Crown, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { ORDEM_PLANOS, PLANOS } from "@/lib/planos/catalogo";

export const metadata = {
  title: "Planos Cestas APP | Básico, Pro e Premium",
  description: "Conheça as soluções de gestão de cestas básicas para cada etapa de crescimento da sua operação.",
};

export default function PlanosPage() {
  return (
    <main className="min-h-screen bg-[#f7faf8] text-[#102619]">
      <div className="mx-auto max-w-[1240px] px-4 pb-24 pt-7 sm:px-6 lg:px-9">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-3 text-sm font-bold text-emerald-950 shadow-sm">
            <ArrowLeft size={17}/> Voltar ao Cestas APP
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[.16em] text-emerald-800">
            <ShieldCheck size={15}/> TAL SOFTHOUSE
          </span>
        </header>
        <section className="mx-auto max-w-[900px] py-9 text-center sm:py-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-emerald-800">
            <Sparkles size={15}/> Uma plataforma. Três formas de crescer.
          </span>
          <h1 className="mt-7 text-[34px] font-black leading-[1.08] tracking-[-.055em] text-emerald-950 sm:text-[48px]">
            A gestão certa para cada fase do seu negócio.
          </h1>
          <p className="mx-auto mt-6 max-w-[690px] text-[15px] leading-7 text-slate-600 sm:text-[17px]">
            Do controle diário de cestas à operação com QR Code, conciliação financeira e inteligência de gestão. Escolha o nível de recursos adequado à sua empresa.
          </p>
        </section>
        <nav aria-label="Selecionar plano" className="mb-2 flex flex-wrap justify-center gap-2">{ORDEM_PLANOS.map(codigo => <a key={codigo} href={`#plano-${codigo}`} className="rounded-full border border-emerald-200 bg-white px-5 py-2.5 text-sm font-bold text-emerald-900 hover:bg-emerald-100 focus-visible:outline focus-visible:outline-emerald-600">{PLANOS[codigo].nome}</a>)}</nav>
        <p className="text-center text-xs text-slate-500">Deslize para comparar os planos</p>
        <section tabIndex={0} className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-8 pt-6 [scrollbar-width:thin] scroll-smooth" aria-label="Comparação de planos">
          {ORDEM_PLANOS.map((codigo) => {
            const plano = PLANOS[codigo];
            const pro = codigo === "PRO";
            return <article id={`plano-${codigo}`} key={codigo} className={`relative flex w-[88%] shrink-0 snap-center flex-col rounded-[30px] border p-6 sm:w-[420px] lg:w-[480px] shadow-[0_20px_55px_rgba(12,65,30,.07)] sm:p-8 ${pro ? "border-emerald-500 bg-[linear-gradient(160deg,#e6f7ec,#fff)] ring-2 ring-emerald-300" : "border-emerald-100 bg-white"}`}>
              {pro && <span className="absolute -top-4 left-6 rounded-full bg-emerald-700 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.12em] text-white shadow-lg">Escolha em destaque</span>}
              <span className="flex h-12 w-12 items-center justify-center rounded-[17px] bg-emerald-100 text-emerald-800">
                {codigo === "PREMIUM" ? <Crown size={23}/> : codigo === "PRO" ? <Sparkles size={23}/> : <Layers3 size={23}/>}
              </span>
              <h2 className="mt-6 text-[30px] font-black tracking-tight text-emerald-950">{plano.nome}</h2>
              <p className="mt-2 min-h-[70px] text-[14px] leading-6 text-slate-600">{plano.descricao}</p>
              <p className="mt-2 border-b border-emerald-100 pb-5 text-[12px] font-semibold text-emerald-800">{plano.publico}</p>
              <p className="mt-6 text-[11px] font-black uppercase tracking-[.18em] text-emerald-700">Recursos incluídos</p>
              <ul className="mt-4 flex-1 space-y-3">
                {plano.recursos.map(recurso => <li key={recurso} className="flex items-start gap-3 text-[13px] leading-5 text-slate-700"><Check size={17} className="mt-0.5 shrink-0 text-emerald-600"/>{recurso}</li>)}
              </ul>
              <a href="https://talsofthouse.com.br" target="_blank" rel="noopener noreferrer" className="mt-8 flex min-h-[52px] items-center justify-center gap-2 rounded-[15px] bg-emerald-800 px-4 text-[13px] font-bold text-white shadow-[0_9px_25px_rgba(12,99,46,.18)] transition hover:bg-emerald-700">
                Consultar contratação <ArrowRight size={17}/>
              </a>
            </article>;
          })}
        </section>
        <div className="mt-8 rounded-[24px] border border-emerald-100 bg-white px-6 py-5 text-center text-[13px] leading-6 text-slate-600">
          Os planos organizam os módulos da mesma plataforma. Preços, usuários e condições comerciais são definidos em proposta; controles de segurança, isolamento de dados e rastreabilidade permanecem em todos os planos.
        </div>
      </div>
    </main>
  );
}
