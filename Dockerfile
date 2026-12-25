FROM node:22-alpine AS dependencies

ARG NPM_REGISTRY=https://registry.npmjs.org
ENV COREPACK_NPM_REGISTRY=${NPM_REGISTRY}
ENV npm_config_registry=${NPM_REGISTRY}
ENV npm_config_update_notifier=false
ENV npm_config_audit=false
ENV npm_config_fund=false
ENV CI=true
RUN npm install -g pnpm@9.15.4 --registry=${NPM_REGISTRY}
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm --ignore-workspace install --frozen-lockfile --registry=https://registry.npmmirror.com

FROM dependencies AS build

COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
RUN mkdir -p /app/data/feedback-uploads && chown -R node:node /app/data
USER node
EXPOSE 3000
CMD ["node", "server.js"]
