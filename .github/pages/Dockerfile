# Bun 1.4.2 reads package-lock.json directly. Keep the project's Node runtime
# without the vulnerable copy of node-tar bundled in npm 12.2.3.
FROM oven/bun@sha256:cb3bbbb08e13a4a2ff400f24c7a2a1d5efa83f6ef8544d52d95a519631e2fc61 AS installer
FROM node@sha256:57701ab7c5e907b8a28c043c4ae5dad66156fc2016bc05602f07d688cf2c0202
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
COPY --from=installer /usr/local/bin/bun /usr/local/bin/bun
USER node
RUN bun --version && node --version && ! command -v npm
