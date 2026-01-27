FROM nginx:stable-alpine@sha256:67cbbcc757a6ce913b33e515b020cfd3923897ad883c452903b1e3487a95a570

LABEL org.opencontainers.image.title="BunkerWeb Hello"
LABEL org.opencontainers.image.description="BunkerWeb hello image"

RUN apk add --no-cache nginx-mod-http-js

# Fix CVEs
RUN apk add --no-cache "libpng>=1.6.54-r0" # CVE-2026-22695 CVE-2026-22801

COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY nginx/headers.js /etc/nginx/headers.js
COPY html/ /usr/share/nginx/html/

EXPOSE 8080
