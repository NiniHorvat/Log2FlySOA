# Uporabi uradno Node.js sliko kot osnovo
FROM node:18

# Nastavi delovno mapo v kontejnerju
WORKDIR /app

# Kopiraj package.json in package-lock.json (če obstaja)
COPY package*.json ./

# Namesti node_modules
RUN npm install

# Kopiraj vse ostale datoteke v delovno mapo
COPY . .

# Odpri port 3000
EXPOSE 3000

# Zaženi aplikacijo
CMD ["node", "server.js"]
