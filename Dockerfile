# syntax=docker/dockerfile:1
# Ejercicio y Nutrición — imagen Docker ALTERNATIVA (opcional).
# El despliegue normal es Render con runtime Node nativo (render.yaml:
# build `npm run build`, start `npm start`); este Dockerfile solo se
# usa si algún día se despliega la app en un host Docker (p. ej. para
# correr db:import-sqlite, que necesita compilación nativa y NO corre
# dentro de Render). No es parte del despliegue a Render.
# Confirmado contra el código de este paquete:
# build = vite (cliente) + tsc (servidor); arranque = server/dist/server/src/index.js
# (tsc emite con la estructura espejo porque server/src/db.ts importa
# ../../db/schema.ts; NO cambiar el CMD sin cambiar ese import).
FROM node:20-slim AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund
COPY . .
# MEDIA_BASE_URL se hornea en el cliente: pásala como build arg
# (docker build --build-arg MEDIA_BASE_URL=/media).
ARG MEDIA_BASE_URL=/media
ENV MEDIA_BASE_URL=$MEDIA_BASE_URL
RUN npm run build

FROM node:20-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json* ./
RUN npm install --omit=dev --no-audit --no-fund
COPY --from=build /app/server/dist ./server/dist
COPY --from=build /app/client/dist ./client/dist
COPY --from=build /app/db ./db
EXPOSE 8080
# La revisión de pagos cada 10 minutos corre DENTRO de este proceso
# (server/src/payments-sweep.ts); no hace falta ningún cron externo.
CMD ["node", "server/dist/server/src/index.js"]
