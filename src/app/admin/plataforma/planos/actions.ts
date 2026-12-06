"use server";

import { revalidatePath } from "next/cache";
import { getPlatformActionContext } from "@/lib/auth/platform-security";
import { registrarAuditoriaPlataforma } from "@/lib/security/platform-audit";
import { createAdminClient } from "@/lib/supabase/admin";
import { planoValido } from "@/lib/planos/catalogo";

export type AlteracaoPlanoState = { success: boolean; message: string };

export async function atualizarPlanoEmpresa(
  _anterior: AlteracaoPlanoState,
  dados: FormData,
): Promise<AlteracaoPlanoState> {
  const seguranca = await getPlatformActionContext();
  if (!seguranca.ok || !seguranca.usuario) {
    return { success: false, message: seguranca.message ?? "Acesso não autorizado." };
  }
  const empresaId = String(dados.get("empresa_id") ?? "").trim();
  const novo = String(dados.get("plano") ?? "").trim();
  const confirmacao = String(dados.get("confirmacao") ?? "").trim().toUpperCase();

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(empresaId) || !planoValido(novo)) {
    return { success: false, message: "Empresa ou plano inválido." };
  }

  const admin = createAdminClient();
  const { data: empresa, error: empresaErro } = await admin.from("empresas")
    .select("id,codigo,nome_fantasia,limite_usuarios").eq("id", empresaId).maybeSingle();
  if (empresaErro || !empresa) return { success: false, message: "Empresa não encontrada." };
  if (confirmacao !== String(empresa.codigo).trim().toUpperCase()) {
    return { success: false, message: "Confirmação incorreta. Digite o código exato da empresa." };
  }

  const { data: antes, error: consultaErro } = await admin.from("empresa_planos")
    .select("plano").eq("empresa_id", empresaId).maybeSingle();
  if (consultaErro) return { success: false, message: "Não foi possível consultar a assinatura atual." };
  const anterior = antes?.plano ?? "BASICO";
  if (anterior === novo) return { success: true, message: "Empresa já está nesse plano." };

  const { error } = await admin.from("empresa_planos").upsert({
    empresa_id: empresaId,
    plano: novo,
    atualizado_por: seguranca.usuario.id,
    updated_at: new Date().toISOString(),
  }, { onConflict: "empresa_id" });

  if (error) {
    console.error("[CESTAS_PLANOS] Erro ao alterar plano", error.code);
    return { success: false, message: "Não foi possível registrar o novo plano." };
  }

  await registrarAuditoriaPlataforma({
    admin,
    empresaId,
    usuarioId: seguranca.usuario.id,
    acao: "PLANO_EMPRESA_ATUALIZADO",
    entidadeId: empresaId,
    dados: { anterior, novo, empresa: empresa.nome_fantasia, limite_usuarios_preservado: empresa.limite_usuarios },
  });
  revalidatePath("/admin/plataforma/planos");
  revalidatePath("/admin/plataforma");
  revalidatePath(`/admin/plataforma/empresas/${empresaId}`);
  return { success: true, message: "Plano registrado. Limite de usuários e dados da empresa foram preservados." };
}
