# ---- Base ----
FROM node:22-alpine AS base
WORKDIR /app

# Install dependencies separately for layer caching
COPY package.json package-lock.json* ./
RUN npm ci

# ---- Dev ----
FROM base AS dev
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
