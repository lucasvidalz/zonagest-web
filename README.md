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

## Estrutura

- `src/app` — rotas (login, admin, worker)
- `src/lib/api` — cliente HTTP para a API .NET
- `src/lib/auth` — sessão via cookies httpOnly
- `public/manifest.json` — PWA instalável

## Build

```bash
npm run build
npm start
```

## Repositório

Projeto Git independente do app Android e da API.
