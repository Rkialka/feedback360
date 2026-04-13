# Prompt para Claude Chrome Extension — Setup Supabase + Netlify

Cole este prompt no Claude (extensão Chrome) com a aba do Supabase ou Netlify aberta.

---

## PARTE 1 — Supabase

> **Abra:** https://supabase.com/dashboard e cole este prompt:

---

Preciso configurar um projeto Supabase para um site Next.js chamado "feedback360". Execute as seguintes tarefas em sequência:

**Passo 1 — Criar projeto**
- Se ainda não existir um projeto chamado "feedback360", crie um novo projeto com esse nome. Escolha a região mais próxima do Brasil (South America / São Paulo). Defina uma senha forte para o banco de dados e anote-a.
- Aguarde o projeto terminar de provisionar antes de continuar.

**Passo 2 — Rodar o SQL de setup**
- Navegue até o SQL Editor do projeto (menu lateral → SQL Editor).
- Crie uma nova query, cole o SQL abaixo na íntegra e execute:

```sql
create table if not exists cv_evaluations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  c1 int2 not null, c2 int2 not null, c3 int2 not null,
  c4 int2 not null, c5 int2 not null, c6 int2 not null,
  r1 int2 not null, r2 int2 not null, r3 int2 not null,
  r4 int2 not null, r5 int2 not null,
  p1 int2 not null, p2 int2 not null, p3 int2 not null, p4 int2 not null,
  comment text
);

create table if not exists feedback_360 (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  q1 text not null, q2 text not null, q3 text not null, q4 text not null,
  q5 text
);

alter table cv_evaluations enable row level security;
alter table feedback_360 enable row level security;

create policy "Allow public insert on cv_evaluations"
  on cv_evaluations for insert to anon with check (true);

create policy "Allow public insert on feedback_360"
  on feedback_360 for insert to anon with check (true);

create policy "Deny anon select on cv_evaluations"
  on cv_evaluations for select to anon using (false);

create policy "Deny anon select on feedback_360"
  on feedback_360 for select to anon using (false);
```

- Confirme que a query rodou sem erros. Se der erro de "already exists", tudo bem — continue.

**Passo 3 — Coletar as credenciais**
- Vá em Project Settings → API.
- Copie e me mostre os dois valores a seguir (vou precisar deles para o Netlify):
  1. **Project URL** (campo "URL")
  2. **service_role key** (campo "service_role" — clique em "Reveal" para ver)

---

## PARTE 2 — Netlify

> **Abra:** https://app.netlify.com e cole este prompt (use os valores do Supabase coletados acima):

---

Preciso fazer o deploy de um site Next.js no Netlify e conectar ao domínio kialka.com.br. Execute as seguintes tarefas em sequência:

**Passo 1 — Importar o repositório**
- Clique em "Add new site" → "Import an existing project".
- Escolha GitHub como provider.
- Busque e selecione o repositório **Rkialka/feedback360**.
- Branch: `main`.
- As configurações de build já estão no `netlify.toml` do repositório — não altere build command nem publish directory manualmente.

**Passo 2 — Adicionar variáveis de ambiente**
- Antes de fazer o primeiro deploy, vá em "Environment variables" (ou "Advanced settings" na tela de import) e adicione exatamente estas 4 variáveis:

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_SITE_URL` | `https://kialka.com.br` |
| `SUPABASE_URL` | *(cole aqui o Project URL do Supabase)* |
| `SUPABASE_SERVICE_ROLE_KEY` | *(cole aqui a service_role key do Supabase)* |
| `ADMIN_PASSWORD` | `renato360` |

**Passo 3 — Fazer o deploy**
- Clique em "Deploy site" e aguarde o build terminar.
- Me informe se o build passou ou se houve erros no log.

**Passo 4 — Conectar o domínio kialka.com.br**
- Vá em Site settings → Domain management → "Add a domain".
- Digite `kialka.com.br` e confirme.
- Também adicione `www.kialka.com.br` se disponível.
- Me mostre quais registros DNS o Netlify está pedindo para configurar (tipo A, CNAME ou nameservers).

**Passo 5 — Confirmar**
- Me mostre a URL final do site no Netlify (formato `xxxxx.netlify.app`) para eu poder testar antes do DNS propagar.
- Confirme que o SSL/HTTPS foi provisionado automaticamente.
