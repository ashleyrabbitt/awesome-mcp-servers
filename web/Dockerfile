FROM node:22-alpine
WORKDIR /app
COPY editorial ./editorial
COPY founder-offers.mjs material-access.mjs material-node.mjs package.json server.mjs mcp-http.mjs mcp-protocol.mjs discovery-mcp.mjs catalog-api.mjs submission-api.mjs business-api.mjs launch-api.mjs dynamic-catalog.mjs dynamic-discovery.mjs digest-worker.mjs ./
COPY public ./public
COPY scripts/build.mjs scripts/build-llms.mjs ./scripts/
ARG SITE_URL
RUN node scripts/build.mjs && node scripts/build-llms.mjs dist https://aisuperpower.cc
ENV NODE_ENV=production
EXPOSE 8080
USER node
CMD ["node", "server.mjs"]


