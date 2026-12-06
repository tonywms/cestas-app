export const instant = false;

import Link from "next/link";
import { ArrowLeft, Building2, ShieldCheck, Sparkles } from "lucide-react";
import { requirePlatformAdminAal2 } from "@/lib/auth/platform-security";
import { createAdminClient } from "@/lib/supabase/admin";
import { ORDEM_PLANOS, PLANOS, obterPlano, planoValido } from "@/lib/planos/catalogo";
import SeletorPlanoEmpresa from "./SeletorPlanoEmpresa";

export default async function PlanosPlataformaPage() {
  await requirePlatformAdminAal2();
  const admin = createAdminClient();
  const [empresas, assinaturas] = await Promise.all([
    admin.from("empresas").select("id,codigo,nome_fantasia,status,limite_usuarios").order("nome_fantasia"),
    admin.from("empresa_planos").select("empresa_id,plano,updated_at"),
  ]);
  if (empresas.error || assinaturas.error) {
    return <main className="mx-auto max-w-[900px] p-8"><Link href="/admin/plataforma">Voltar à plataforma</Link><p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-5 font-semibold text-red-800">Não foi possível consultar os planos. Verifique se a migração comercial foi aplicada.</p></main>;
  }
  const planosPorEmpresa = new Map((assinaturas.data ?? []).map(x => [x.empresa_id, x]));
  const lista = empresas.data ?? [];
  return <main className="app-premium min-h-screen px-4 py-8 text-[#142018] sm:px-8">
    <div className="mx-auto max-w-[1200px]">
      <Link href="/admin/plataforma" className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-3 text-[12px] font-bold text-emerald-900"><ArrowLeft size={17}/> Voltar à plataforma</Link>
      <header className="mt-7 rounded-[27px] bg-[linear-gradient(130deg,#0a4928,#167d44)] p-7 text-white shadow-xl">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[.18em] text-emerald-100"><ShieldCheck size={16}/> Administração comercial segura</p>
        <h1 className="mt-3 text-[32px] font-black tracking-tight sm:text-[42px]">Planos das empresas</h1>
        <p className="mt-3 max-w-[800px] text-[13px] leading-6 text-white/80">Gerencie Básico, Pro e Premium por empresa. A mudança exige MFA, confirmação do código e registro de auditoria. Os acessos anteriores são preservados nesta etapa de implantação.</p>
      </header>
      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        {ORDEM_PLANOS.map(c => <div key={c} className="rounded-[22px] border border-emerald-100 bg-white p-5">
          <div className="flex items-center gap-2 text-emerald-700"><Sparkles size={17}/><strong className="text-[17px]">{PLANOS[c].nome}</strong></div>
          <p className="mt-2 text-[12px] leading-5 text-slate-600">{PLANOS[c].descricao}</p>
        </div>)}
      </section>
      <div className="mt-8 flex items-center gap-2"><Building2 size={20} className="text-emerald-700"/><h2 className="text-[20px] font-black">Empresas cadastradas ({lista.length})</h2></div>
      <section className="mt-4 grid gap-5 md:grid-cols-2">
        {lista.map(empresa => {
          const assinatura = planosPorEmpresa.get(empresa.id);
          const codigo = planoValido(assinatura?.plano) ? assinatura.plano : "BASICO";
          const plano = obterPlano(codigo);
          return <article key={empresa.id} className="rounded-[24px] border border-emerald-100 bg-white p-5 shadow-[0_10px_32px_rgba(17,63,33,.05)]">
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-[10px] font-black tracking-wider text-emerald-700">{empresa.codigo}</p><h3 className="mt-1 text-[18px] font-black text-emerald-950">{empresa.nome_fantasia}</h3></div>
              <span className="rounded-full bg-emerald-100 px-3 py-2 text-[11px] font-black text-emerald-800">{plano.nome}</span>
            </div>
            <p className="mt-3 text-[12px] text-slate-600">Status: {empresa.status} · Limite contratado: {empresa.limite_usuarios} usuário(s)</p>
            <SeletorPlanoEmpresa empresaId={empresa.id} empresaCodigo={empresa.codigo} atual={codigo}/>
          </article>;
        })}
      </section>
      <p className="mt-7 rounded-[18px] border border-amber-100 bg-white p-5 text-[12px] leading-6 text-slate-600">Importante: nesta primeira entrega, o plano fica registrado e administrável, mas a ativação dos bloqueios por recurso ocorrerá em uma etapa controlada para evitar interromper conferências, vendas ou fechamentos já iniciados.</p>
    </div>
  </main>;
}
