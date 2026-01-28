FROM nginx:stable-alpine@sha256:313676e806e25fbc67d448fa236a77b4c3e5fe85311e4680f4a227b354c64f62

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
