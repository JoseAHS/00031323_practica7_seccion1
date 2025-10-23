# Practica7 - 00031323_practica7_seccion1

## Estructura
- Server-BE: Backend con Express, Mongoose, JWT.
- Cliente-FE: Frontend con Vite + React.

## Backend (Server-BE)
1. Ir a Server-BE
2. Copiar `.env.example` a `.env` y ajustar valores:
   - PORT=4000
   - MONGO_URI=mongodb://localhost:27017/practica7_00031323
   - JWT_SECRET=tu_secreto
3. npm install
4. npm run dev

Rutas:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me (protegida)

## Frontend (Cliente-FE)
1. Ir a Cliente-FE
2. npm install
3. Copiar `.env.example` a `.env` si desea cambiar la URL de la API.
4. npm run dev

## Notas
- No subir archivos `.env` al repo público.
- Este proyecto usa MongoDB por defecto en local. Si deseas usar Atlas, modifica `MONGO_URI` en Server-BE/.env.
- El proyecto está basado en la guía/ejemplo referenciada en la Guía de laboratorio (autenticación con token, almacenamiento en localStorage).
