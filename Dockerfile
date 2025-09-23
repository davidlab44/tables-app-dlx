# Imagen base de Node.js
FROM node:20.19.0

# Instalar Ionic CLI de manera global
RUN npm install -g @ionic/cli
RUN npm install -g @ionic/cli @angular/cli


# Establecer directorio de trabajo
WORKDIR /usr/src/app

# Copiar los archivos de dependencias primero (para aprovechar cache de Docker)
COPY package*.json ./

# Instalar dependencias forzando la resolución de conflictos
RUN npm install --force

# Copiar el resto del código de la aplicación
COPY . .

# Exponer el puerto usado por Ionic
EXPOSE 4200

# Comando por defecto: iniciar la app
CMD ["ionic", "serve", "--host=0.0.0.0", "--port=4200", "--disableHostCheck", "--no-open"]

