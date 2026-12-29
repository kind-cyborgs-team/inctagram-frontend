FROM node:24.23.0-bookworm-slim AS dependencies
WORKDIR /app

RUN test "$(node --version)" = "v24.23.0" \
  && npm install --global --ignore-scripts pnpm@11.23.0 \
    && test "$(pnpm --version)" = "11.23.0"

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN HUSKY=0 pnpm install --frozen-lockfile

FROM dependencies AS builder
COPY . .
RUN pnpm run build:production

FROM dependencies AS runner
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --chown=1000:1000 --from=builder /app/.next ./.next
COPY --chown=1000:1000 --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/tsconfig.json ./tsconfig.json

RUN test "$(id -u node)" = "1000" \
    && test "$(id -g node)" = "1000" \
    && mkdir -p /app/.next/cache \
    && chown -R node:node /app/.next/cache

USER node
EXPOSE 3000
CMD ["pnpm", "run", "start", "--hostname", "0.0.0.0"]
