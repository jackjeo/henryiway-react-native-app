FROM node:20-alpine AS base

RUN corepack enable

FROM base AS builder

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm ci

COPY . .

RUN npx expo export:embed --platform ios --dev false --reset-cache

FROM base AS runner

WORKDIR /app

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 expo

COPY --from=builder --chown=expo:nodejs /app/ios ./ios
COPY --from=builder --chown=expo:nodejs /app/android ./android
COPY --from=builder --chown=expo:nodejs /app/src ./src
COPY --from=builder --chown=expo:nodejs /app/package.json ./package.json
COPY --from=builder --chown=expo:nodejs /app/app.json ./app.json
COPY --from=builder --chown=expo:nodejs /app/tailwind.config.js ./
COPY --from=builder --chown=expo:nodejs /app/babel.config.js ./
COPY --from=builder --chown=expo:nodejs /app/tsconfig.json ./

USER expo

EXPOSE 8081

CMD ["npx", "expo", "start"]
