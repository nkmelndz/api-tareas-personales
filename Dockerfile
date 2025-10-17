# Base image
FROM node:20-alpine AS base
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy source
COPY src ./src

# Expose and run
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "src/server.js"]

# -------- Development image (optional) --------
FROM node:20-alpine AS dev
WORKDIR /app
COPY package*.json ./
RUN npm install && npm cache clean --force
COPY . .
ENV NODE_ENV=development
EXPOSE 3000
CMD ["npm", "run", "dev"]
