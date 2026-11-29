# crud-node.js

Servidor web básico con **Node.js** y **Express**. Es la base de un CRUD (crear, leer, actualizar y eliminar registros) que se construye por etapas mientras aprendo desarrollo backend con JavaScript.

## Tecnologías
- Node.js
- Express 5
- dotenv (configuración por variables de entorno)
- nodemon (recarga automática en desarrollo)

## Cómo ejecutarlo
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar `.env-example` como `.env` y ajustar el puerto si es necesario.
3. Iniciar el servidor:
   ```bash
   npm start      # modo normal
   npm run dev    # modo desarrollo con nodemon
   ```
4. Abrir `http://localhost:3000` en el navegador.

## Estado
- [x] Servidor Express con ruta principal y puerto configurable
- [ ] Rutas CRUD (GET, POST, PUT, DELETE)
- [ ] Conexión a base de datos

Autor: Abel Morales — Técnico en Informática
