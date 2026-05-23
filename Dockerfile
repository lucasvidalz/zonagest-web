# Build e runtime com Node 22 (Next.js 16 exige >= 20.9)
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Railway: defina API_URL ou NEXT_PUBLIC_API_URL nas Variables (disponível no build).
ARG API_URL=https://zonagest-api-production.up.railway.app
ARG NEXT_PUBLIC_API_URL=https://zonagest-api-production.up.railway.app
ENV API_URL=${API_URL}
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NODE_ENV=production

RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
# Runtime: servidor Next lê API_URL a cada request (Railway Variables).
ENV API_URL=https://zonagest-api-production.up.railway.app
ENV NEXT_PUBLIC_API_URL=https://zonagest-api-production.up.railway.app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.ts ./next.config.ts

EXPOSE 3000

CMD ["npm", "run", "start"]
