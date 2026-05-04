# Minian de Ort - Plataforma Web y Mobile

Plataforma moderna fullstack para gestionar información del Minian de Ort, incluyendo contenido institucional, multimedia y calendario hebreo personalizado.

## 🏗️ Arquitectura del Proyecto

### Stack Tecnológico

**Backend:**
- Node.js + Express
- PostgreSQL (Sequelize ORM)
- JWT para autenticación
- Hebcal API integration

**Frontend:**
- React 18 + Vite
- PWA con Service Workers
- Mobile-first responsive design
- Tema color Beige

## 📁 Estructura del Proyecto

```
MinianOrt/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuración (DB, env)
│   │   ├── models/          # Modelos Sequelize
│   │   ├── routes/          # Rutas API
│   │   ├── controllers/     # Lógica de negocio
│   │   ├── middleware/      # Middlewares (auth, etc)
│   │   ├── services/        # Servicios (Hebcal, cache)
│   │   ├── utils/           # Utilidades
│   │   ├── migrations/      # Scripts de DB
│   │   └── index.js         # Entry point
│   ├── uploads/             # Archivos subidos
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── pages/           # Páginas principales
│   │   ├── components/      # Componentes React
│   │   │   ├── admin/       # Dashboard admin
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API client
│   │   ├── styles/          # CSS global
│   │   ├── assets/          # Imágenes, iconos
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js       # Configuración Vite + PWA
│   ├── package.json
│   └── .gitignore
│
├── .github/
│   └── copilot-instructions.md
│
├── README.md
└── .gitignore
```

## 📊 Modelos de Base de Datos

### Admin
```
- id (UUID)
- email (unique)
- password (hashed)
- name
- isActive
- createdAt, updatedAt
```

### Content
```
- id (UUID)
- type (banner | news | reel | text)
- title
- description
- imageUrl
- videoUrl
- order
- isActive
- createdAt, updatedAt
```

### HebcalConfig
```
- id (UUID)
- year
- geonameid
- showMajor, showMinor, showModern
- candleLightingOffset
- lastCachedAt
- createdAt, updatedAt
```

## 🔌 Endpoints API

### Autenticación
- `POST /api/auth/login` - Login admin

### Público
- `GET /api/public/banners` - Obtener banners
- `GET /api/public/news` - Obtener noticias
- `GET /api/public/reels` - Obtener videos
- `GET /api/public/text/institutional` - Texto institucional
- `GET /api/public/calendar?year=2026` - Calendario hebreo

### Admin (requiere JWT)
- `GET /api/admin/content` - Listar contenido
- `POST /api/admin/content` - Crear contenido
- `PUT /api/admin/content/:id` - Actualizar contenido
- `DELETE /api/admin/content/:id` - Eliminar contenido
- `GET /api/admin/hebcal-config` - Obtener config Hebcal
- `PUT /api/admin/hebcal-config/:id` - Actualizar config

## 🚀 Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env

# Actualizar .env con credenciales PostgreSQL

# Crear admin por defecto
npm run seed

# Iniciar servidor
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Acceder a:
- **Web:** http://localhost:5173
- **API:** http://localhost:5000
- **Admin:** http://localhost:5173/login

## 🔐 Autenticación

### Login
```javascript
POST /api/auth/login
{
  "email": "admin@minian.local",
  "password": "admin123"
}

Response:
{
  "token": "eyJhbGc...",
  "admin": {
    "id": "...",
    "email": "admin@minian.local",
    "name": "Administrator"
  }
}
```

El token JWT se envía en el header:
```
Authorization: Bearer <token>
```

## 📅 Integración Hebcal

La API de Hebcal se consume con parámetros configurables desde el panel admin:

```
https://www.hebcal.com/hebcal?v=1&cfg=json&year=2026&...
```

**Parámetros principales:**
- `year` - Año a consultar
- `geonameid` - Ubicación (default: 3435910 = Buenos Aires)
- `maj`, `min`, `nx` - Mostrar eventos mayores/menores/modernos
- `b` - Minutos antes del atardecer para encendido

**Caching:** Los resultados se cachean por 1 hora (configurable en .env)

## 📱 PWA Features

- ✅ Instalable como app
- ✅ Funciona offline
- ✅ Push notifications (preparado)
- ✅ Mobile-first responsive
- ✅ Service Workers

## 🎨 Theme Colors

- **Primary:** Beige `#f5f1e8`
- **Primary Dark:** `#d4ccc`
- **Accent:** Brown `#8b4513`
- **Text Dark:** `#333333`
- **Text Light:** `#666666`

## 🚢 Deploy

### Backend (Node.js)
```bash
npm install --production
NODE_ENV=production npm start
```

### Frontend (Build)
```bash
npm run build
# Servir carpeta 'dist' con servidor web
```

**Variables de entorno requeridas:**
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`
- `JWT_SECRET` (cambiar en producción)
- `CORS_ORIGIN`
- `PORT`

## 📝 Plan de Desarrollo

1. ✅ Arquitectura base
2. ✅ Backend scaffolding
3. ✅ Frontend scaffolding
4. ⬜ Instalar dependencias
5. ⬜ Migración DB initial
6. ⬜ Seed admin user
7. ⬜ Pruebas manuales endpoints
8. ⬜ Optimizaciones SEO
9. ⬜ Deploy staging
10. ⬜ Deploy producción

## 🔧 Scripts Útiles

### Backend
```bash
npm run dev      # Desarrollo con nodemon
npm run start    # Producción
npm run migrate  # Ejecutar migraciones
npm run seed     # Crear admin por defecto
```

### Frontend
```bash
npm run dev      # Dev server Vite
npm run build    # Build producción
npm run preview  # Preview build
```

## 📦 Dependencias Principales

**Backend:**
- express, sequelize, pg
- jsonwebtoken, bcryptjs
- axios, node-cache
- multer, cors, dotenv

**Frontend:**
- react, react-dom, react-router-dom
- axios, date-fns
- vite, vite-plugin-pwa

## 🤝 Contribuciones

Estructura clara y modular para agregar features:

```javascript
// Nuevo modelo
src/models/NewModel.js

// Nuevo endpoint
src/routes/newRoute.js

// Nuevo componente
frontend/src/components/NewComponent.jsx

// Nuevo hook
frontend/src/hooks/useNewHook.js
```

## 📞 Contacto

- Email: info@minianort.local
- Teléfono: +54 11 xxxx-xxxx

---

**Última actualización:** Mayo 2026  
**Versión:** 1.0.0  
**Estado:** En desarrollo
"# MinianOrt"  
