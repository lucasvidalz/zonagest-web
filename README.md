# ZonaGest Web (PWA)

Cliente web do ZonaGest: **Next.js**, **React**, **TypeScript**, **Tailwind CSS** e **Serwist** (PWA / service worker em produção).

## Requisitos

- Node.js 20+
- API ZonaGest (.NET) em execução

## Configuração

```bash
cp .env.local.example .env.local
# Edite NEXT_PUBLIC_API_URL (ex.: http://localhost:8080)
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Contas de teste (seed da API)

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

## Build

```bash
npm run build
npm start
```
