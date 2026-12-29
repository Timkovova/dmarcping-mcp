FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

COPY index.mjs LICENSE README.md glama.json ./

USER node

ENTRYPOINT ["node", "index.mjs"]
