# Build stage
FROM node:23.3.0-alpine3.19 AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN apk update && apk upgrade && npm ci

COPY . .

# Vite build (no env here)
RUN npm run build

# Runtime stage
FROM nginx:alpine

RUN apk update && apk upgrade
RUN apk add --no-cache gettext

# Remove default config
RUN rm /etc/nginx/conf.d/default.conf

# Custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static files
COPY --from=build /app/dist /usr/share/nginx/html

# Runtime env substitution
COPY env.template.js /usr/share/nginx/html/env.template.js
COPY entrypoint.sh /entrypoint.sh

RUN chmod +x /entrypoint.sh

EXPOSE 80

ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
