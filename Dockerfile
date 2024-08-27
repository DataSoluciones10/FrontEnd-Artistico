FROM node:18-alpine as deps
WORKDIR /app
COPY package.json ./
RUN npm install

# Create stage to build app
FROM node:18-alpine as build
WORKDIR /app
COPY --from=deps /app/ ./
COPY . .
RUN npm run build