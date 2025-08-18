# Uporabi manjšo Alpine verzijo Node.js
FROM node:18-alpine

# Nastavi delovno mapo v kontejnerju
WORKDIR /app

# Kopiraj package.json in package-lock.json (če obstaja)
COPY package*.json ./

# Namesti odvisnosti
RUN npm install

# Kopiraj preostale datoteke
COPY . .

# Izpostavi port, na katerem teče aplikacija
EXPOSE 4001

# Zaženi aplikacijo
CMD ["node", "server.js"]
