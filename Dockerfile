# FROM node:18-alpine as deps
# WORKDIR /app
# COPY package.json ./
# RUN npm install

# # Create stage to build app
# FROM node:18-alpine as build
# WORKDIR /app
# COPY --from=deps /app/ ./
# COPY . .
# RUN npm run build




FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]





# FROM node:18-alpine
# WORKDIR /app
# COPY package*.json ./
# RUN npm install
# COPY . .
# EXPOSE 5173
# CMD ["npm", "run", "dev"]