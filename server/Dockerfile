# FROM node:20-alpine
# WORKDIR /app

# COPY package*.json ./

# RUN npm install
# COPY . .

# EXPOSE 5000

# CMD ["npm" , "start"]

FROM node:20-alpine

WORKDIR /app

# install deps (use npm ci if you have a lockfile; otherwise npm install)
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi

# copy source
COPY . .

ENV NODE_ENV=production PORT=5000
EXPOSE 5000

CMD ["node", "server.js"]

