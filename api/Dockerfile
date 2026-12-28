# Built by Railway from the repo root (Dockerfile path api/Dockerfile). Only api/ and db/migrations/ go in the image.
FROM node:20-slim
ENV NODE_ENV=production
WORKDIR /app/api
COPY api/package.json api/package-lock.json ./
RUN npm ci --include=dev
COPY api/ ./
COPY db/migrations/ /app/db/migrations/
RUN npm run build && npm prune --omit=dev
# Railway's pre-deploy command runs `node scripts/migrate.mjs` in this image before each deploy starts.
CMD ["node", "dist/index.js"]
