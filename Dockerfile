FROM nginx:stable-alpine

LABEL org.opencontainers.image.title="BunkerWeb Hello"
LABEL org.opencontainers.image.description="BunkerWeb hello image"

RUN apk add --no-cache nginx-mod-http-js

COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY nginx/headers.js /etc/nginx/headers.js
COPY html/ /usr/share/nginx/html/
