FROM node:16.20.2-alpine

WORKDIR /app

# Copiar package files
COPY package*.json ./

# Eliminar paquete node problemático y fix de versiones
RUN npm pkg delete dependencies.node || true && \
    npm pkg set devDependencies.@types/node="16.18.0" && \
    npm pkg set devDependencies.@types/ws="8.5.4" && \
    npm install

# Copiar el resto del código
COPY . .

# Build de la aplicación Angular
RUN npm run build

# Exponer puerto
EXPOSE 4200

# Comando para iniciar
CMD ["npm", "start"]