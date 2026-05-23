# ZonaGest Web (PWA)

Cliente web do ZonaGest: **Next.js**, **React**, **TypeScript**, **Tailwind CSS** e **Serwist** (PWA / service worker em produção).

## Branches e API

| Branch | API padrão | Arquivo |
|--------|------------|---------|
| **`dev`** | .NET local `http://localhost:8080` | `.env.development` / `.env.production` |
| **`main`** | Produção (Railway) | `.env.production` |

Não é obrigatório criar `.env.local` na branch `dev` — as URLs já vêm dos arquivos versionados acima.

## Requisitos

- Node.js 20+
- API ZonaGest (.NET) em execução (na `dev`, local na porta 8080)

## Desenvolvimento (branch `dev`)

```bash
git checkout dev
npm install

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
npm run build
npm start
```

A API usada é a de produção definida em `.env.production`.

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
