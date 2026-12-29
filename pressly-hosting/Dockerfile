FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY --chown=node:node . .
RUN chown node:node /app && chown -R node:node /app/node_modules
USER node
RUN --network=none env -i PATH=/usr/local/bin:/usr/bin:/bin HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run build
USER root
RUN --network=none test -f dist/index.html && test -z "$(find dist ! -type d ! -type f -print -quit)"

FROM nginx:stable-alpine
COPY pressly-hosting/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -q --spider http://127.0.0.1/ || exit 1
