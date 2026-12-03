FROM node:22-alpine
WORKDIR /app
COPY server.mjs ./
ENV PORT=8787 HOST=0.0.0.0 DATA=/data TRUST_PROXY=true
VOLUME /data
EXPOSE 8787
USER node
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8787/health || exit 1
CMD ["node", "server.mjs"]
