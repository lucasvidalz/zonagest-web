# ZonaGest Web (PWA)

Cliente web do ZonaGest: **Next.js**, **React**, **TypeScript**, **Tailwind CSS** e **Serwist** (PWA / service worker em produção).

## Variáveis de ambiente

Arquivos com valores reais **não são versionados** (evita vazar localhost na `main` / produção).

| Uso | Copiar | Valor típico |
|-----|--------|----------------|
| `npm run dev` (branch `dev`) | `.env.development.example` → `.env.development` | `http://localhost:8080` |
| `npm run build` local | `.env.production.example` → `.env.production` | URL da API Railway |
| Override pontual | `.env.local.example` → `.env.local` | opcional |

**Deploy na `main`:** configure `NEXT_PUBLIC_API_URL` no painel do Railway (ou copie `.env.production.example` só no servidor de build). O repositório não carrega mais `.env.production` commitado.

### Railway (serviço `zonagest-web`)

1. Repositório: `lucasvidalz/zonagest-web`, branch **`main`**, root vazio.
2. **Variables (serviço web):**
   - `API_URL` = `https://zonagest-api-production.up.railway.app` (sem barra no final, **não** use `localhost`)
   - `NEXT_PUBLIC_API_URL` = mesma URL
   - Se `API_URL` existir mas estiver **vazia**, o Railway sobrescreve o Dockerfile e o login devolve **502** — apague a variável ou preencha corretamente.
3. **Variables (serviço API):** `Jwt__Key` com **≥ 32 caracteres**, `Jwt__Issuer`, `Jwt__Audience` (ver `production.env.example` na API).
3. **Settings → Build:** pode deixar Railpack; o `railway.toml` define `npm ci && npm run build` e `npm run start`.
4. **Settings → Networking:** **Generate Domain** (senão o serviço fica “Unexposed”).
5. **Wait for CI:** só ative se o workflow `.github/workflows/ci.yml` estiver verde; senão desative para não travar deploy.
6. Next.js 16 exige **Node ≥ 20.9** — o projeto usa `.nvmrc` (`22`) e `engines` no `package.json`.

Se o deploy falhar, abra o deployment → **View logs** e procure erro de versão do Node ou de `npm run build`.

## Requisitos

- Node.js 20+
- API ZonaGest (.NET) em execução (na `dev`, local na porta 8080)

## Desenvolvimento (branch `dev`)

```bash
git checkout dev
npm install
cp .env.development.example .env.development

# Terminal 1 — API (pasta ZonaGest-Api, branch dev)
cd ../ZonaGest-Api/ZonaGest.Api
dotnet run

# Terminal 2 — frontend
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Build local com a mesma API:

```bash
npm run build
npm start
```

## Produção (branch `main`)

```bash
git checkout main
npm install
cp .env.production.example .env.production   # ou use variáveis no Railway
npm run build
npm start
```

## Contas de teste (seed da API local)

- Admin: `admin@zonagest.com` / `Admin@123`
- Funcionário: `func@zonagest.com` / `Func@123`

## Funcionalidades

### Administrador

- Painel com métricas
- Equipe (CRUD funcionários)
- Ambientes de trabalho (CRUD)
- Tarefas (listagem, filtros, atribuição, detalhe)
- Tipos de tarefa / modelos (CRUD)
- Monitoramento, relatórios, ocorrências (leitura)
- Notificações e perfil

### Funcionário

- Minhas tarefas (filtro por responsável)
- Execução (visualizar → iniciar → pausar/retomar → concluir)
- Histórico de atividades
- Registrar ocorrências
- Notificações e perfil

## Estrutura

- `src/app` — rotas (App Router)
- `src/lib/api` — cliente HTTP para a API .NET
- `src/lib/actions` — Server Actions (mutações)
- `src/lib/auth` — sessão via cookies httpOnly
