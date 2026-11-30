FROM node:24-slim

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
COPY public ./public

ARG REVISION=desconocida
LABEL org.opencontainers.image.revision=$REVISION
ENV REVISION=$REVISION
ENV HOST=0.0.0.0
ENV PORT=3000

USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
