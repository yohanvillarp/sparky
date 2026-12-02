FROM node:24-alpine AS base
WORKDIR /app

RUN corepack enable

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/web/package.json ./apps/web/package.json
COPY apps/server/package.json ./apps/server/package.json

RUN pnpm install --frozen-lockfile

COPY apps ./apps
COPY scripts ./scripts

RUN pnpm build

ENV NODE_ENV=production
ENV SERVE_WEB=true
ENV PORT=4174

EXPOSE 4174

CMD ["node", "apps/server/src/index.ts"]
