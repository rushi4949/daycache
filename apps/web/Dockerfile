FROM node:22-alpine AS base

RUN npm install -g pnpm

WORKDIR /app

# Copy workspace manifests first for dependency caching
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/web/package.json ./apps/web/package.json

RUN pnpm install --frozen-lockfile

# Copy web source and build
COPY apps/web ./apps/web

ARG NEXT_PUBLIC_API_URL=http://localhost:8000
ARG API_INTERNAL_URL=http://api:8000
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV API_INTERNAL_URL=${API_INTERNAL_URL}
ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm --filter @daycache/web build

EXPOSE 3000

CMD ["pnpm", "--filter", "@daycache/web", "start", "--hostname", "0.0.0.0", "--port", "3000"]
