FROM node:24-alpine

WORKDIR /app/src/backend

COPY src/backend/package*.json ./
RUN npm install --omit=dev

COPY src/backend/server.js ./
COPY src/frontend ../frontend

EXPOSE 8080

CMD ["node", "server.js"]
