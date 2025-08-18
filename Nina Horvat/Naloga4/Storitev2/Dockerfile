# Izberi uradno Node.js sliko (lahko prilagodiš verzijo)
FROM node:18

# Nastavi delovno mapo v containerju
WORKDIR /app

# Kopiraj package.json in package-lock.json (če obstaja)
COPY package*.json ./

# Namesti odvisnosti
RUN npm install

# Kopiraj ostale datoteke aplikacije
COPY . .

# Izpostavi port, na katerem teče aplikacija
EXPOSE 4007

# Zaženi aplikacijo
CMD ["node", "server.js"]
