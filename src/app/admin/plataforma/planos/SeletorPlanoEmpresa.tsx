"use client";

import { useActionState } from "react";
import { atualizarPlanoEmpresa, type AlteracaoPlanoState } from "./actions";
import { ORDEM_PLANOS, PLANOS, type PlanoCodigo } from "@/lib/planos/catalogo";

const inicial: AlteracaoPlanoState = { success: false, message: "" };

export default function SeletorPlanoEmpresa({ empresaId, empresaCodigo, atual }: {
  empresaId: string;
  empresaCodigo: string;
  atual: PlanoCodigo;
}) {
  const [estado, acao, pendente] = useActionState(atualizarPlanoEmpresa, inicial);
  return <form action={acao} className="mt-4 space-y-3 rounded-[18px] border border-emerald-100 bg-[#f7fbf8] p-4">
    <input type="hidden" name="empresa_id" value={empresaId}/>
    <label className="block text-[11px] font-black uppercase tracking-[.12em] text-emerald-900">Plano contratado
      <select name="plano" defaultValue={atual} className="mt-2 h-11 w-full rounded-xl border border-emerald-200 bg-white px-3 text-[13px] font-bold text-emerald-950">
        {ORDEM_PLANOS.map(x => <option key={x} value={x}>{PLANOS[x].nome}</option>)}
      </select>
    </label>
    <label className="block text-[11px] font-semibold text-slate-600">Confirmar código da empresa: {empresaCodigo}
      <input name="confirmacao" required autoComplete="off" placeholder={empresaCodigo} className="mt-2 h-11 w-full rounded-xl border border-emerald-200 bg-white px-3 text-[13px] font-bold uppercase text-slate-900"/>
    </label>
    <p className="text-[11px] leading-5 text-slate-500">Alteração comercial com auditoria. Não reduz usuários automaticamente, não apaga dados e não altera o estoque.</p>
    <button type="submit" disabled={pendente} className="min-h-11 w-full rounded-xl bg-emerald-800 px-3 text-[12px] font-bold text-white disabled:opacity-60">
      {pendente ? "Registrando..." : "Salvar plano"}
    </button>
    {estado.message && <p role="status" className={`rounded-lg px-3 py-2 text-[11px] font-semibold ${estado.success ? "bg-emerald-100 text-emerald-900" : "bg-red-50 text-red-800"}`}>{estado.message}</p>}
  </form>;
}
