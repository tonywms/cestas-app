-- Cestas APP: base de planos comerciais por tenant (aditiva, sem bloqueio operacional).
-- Contratos legados recebem PREMIUM, preservando todos os recursos existentes.
create table if not exists public.empresa_planos (
  empresa_id uuid primary key references public.empresas(id) on delete cascade,
  plano text not null default 'BASICO' check (plano in ('BASICO', 'PRO', 'PREMIUM')),
  atualizado_por uuid null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.empresa_planos enable row level security;

-- A leitura direta é restrita à própria empresa; escrita comercial é apenas server-side.
revoke all on table public.empresa_planos from anon, authenticated;
grant select on table public.empresa_planos to authenticated;

drop policy if exists empresa_planos_select_propria_empresa on public.empresa_planos;
create policy empresa_planos_select_propria_empresa on public.empresa_planos
  for select to authenticated
  using (exists (
    select 1 from public.empresa_usuarios eu
    where eu.empresa_id = empresa_planos.empresa_id
      and eu.usuario_id = (select auth.uid()) and eu.ativo = true
  ));

-- Execute somente na implantação inicial: preserva empresas que já operam.
insert into public.empresa_planos (empresa_id, plano)
select id, 'PREMIUM'
from public.empresas
on conflict (empresa_id) do nothing;

comment on table public.empresa_planos is 'Plano comercial por empresa; configurações operacionais existentes são independentes.';
