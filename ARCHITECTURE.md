# MinianOrt - Plataforma Web Moderna Full Stack

Plataforma web y mobile (PWA) para la comunidad del Minian de Ort, con panel de administración integrado para gestionar contenido, noticias, videos y calendario hebreo.

## 🏗️ Arquitectura del Proyecto

### Stack Tecnológico

**Frontend:**
- React 19.2.6 con React Compiler habilitado
- Vite 8.0.12 (bundler y dev server)
- TypeScript 6.0.2
- TailwindCSS 3.4.0 (estilos con tema beige personalizado)
- Zustand 4.4.1 (gestión de estado global)
- React Router DOM 6.20 (navegación)
- Axios 1.6 (cliente HTTP)
- Date-fns 3.0 (manejo de fechas)
- Swiper 11.0 (carruseles)
- PWA (Progressive Web App)

**Backend:**
- Node.js + Express 4.18.2
- TypeScript 6.0.2
- Zod 3.22 (validación de datos)
- JWT para autenticación
- bcryptjs para hashing de contraseñas
- Multer para upload de archivos
- Axios para consumir APIs externas
- Node-cron para tareas programadas

**Persistencia:**
- Archivos JSON en `/storage/data/`
- Sistema de archivos para uploads
- Cache local para Hebcal API

## 📁 Estructura del Proyecto

```
MinianOrt/
├── backend/                          # Backend Node.js + Express
│   ├── src/
│   │   ├── controllers/              # Lógica de endpoints
│   │   │   ├── authController.ts
│   │   │   ├── bannerController.ts
│   │   │   ├── newsController.ts
│   │   │   ├── reelController.ts
│   │   │   └── configController.ts
│   │   ├── services/                 # Lógica de negocio
│   │   │   ├── adminService.ts
│   │   │   ├── bannerService.ts
│   │   │   ├── newsService.ts
│   │   │   ├── reelService.ts
│   │   │   ├── hebcalService.ts
│   │   │   └── appSettingsService.ts
│   │   ├── routes/                   # Definición de rutas API
│   │   │   ├── authRoutes.ts
│   │   │   ├── bannerRoutes.ts
│   │   │   ├── newsRoutes.ts
│   │   │   ├── reelRoutes.ts
│   │   │   └── configRoutes.ts
│   │   ├── middleware/               # Middlewares Express
│   │   │   └── auth.ts               # Autenticación JWT
│   │   ├── types/                    # Tipos TypeScript compartidos
│   │   ├── validators/               # Validación con Zod
│   │   ├── utils/                    # Utilidades
│   │   │   ├── errors.ts
│   │   │   ├── filesystem.ts
│   │   │   └── jwt.ts
│   │   └── server.ts                 # Punto de entrada
│   ├── package.json
│   ├── tsconfig.json
│   └── dist/                         # Output compilado
│
├── src/                              # Frontend React
│   ├── components/
│   │   ├── common/                   # Componentes reutilizables
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Layout.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── NewsGrid.tsx
│   │   │   ├── ReelGrid.tsx
│   │   │   └── Calendar.tsx
│   │   ├── pages/                    # Páginas/Pantallas
│   │   │   ├── HomePage.tsx
│   │   │   ├── AdminLoginPage.tsx
│   │   │   └── AdminDashboardPage.tsx
│   │   └── admin/                    # Componentes admin (futuro)
│   ├── context/
│   │   └── store.ts                  # Zustand stores
│   ├── services/
│   │   └── apiClient.ts              # Cliente HTTP centralizado
│   ├── types/
│   │   └── index.ts                  # Tipos TypeScript
│   ├── utils/                        # Utilidades frontend
│   ├── hooks/                        # Hooks React personalizados
│   ├── assets/                       # Imágenes y recursos
│   ├── App.tsx                       # Componente raíz
│   ├── main.tsx                      # Punto de entrada
│   └── index.css                     # Estilos globales
│
├── storage/                          # Persistencia de datos
│   ├── data/                         # JSON con contenido
│   │   ├── admins.json
│   │   ├── banners.json
│   │   ├── news.json
│   │   ├── reels.json
│   ├── config/
│   │   ├── app-settings.json
│   │   └── hebcal-config.json
│   ├── cache/
│   │   └── hebcal-events.json        # Cache de eventos
│   └── uploads/
│       ├── banners/                  # Imágenes de banners
│       └── reels/                    # Videos subidos
│
├── public/
│   ├── MinianOrt.jpg                # Logo de la aplicación
│   ├── manifest.json                # PWA manifest
│   └── sw.js                        # Service Worker
│
├── .env.local                       # Variables de entorno (local)
├── .env.example                     # Plantilla de variables
├── vite.config.ts                   # Configuración Vite
├── tailwind.config.ts               # Configuración TailwindCSS
├── postcss.config.js                # Configuración PostCSS
├── tsconfig.json                    # Configuración TypeScript raíz
├── tsconfig.app.json                # Configuración TypeScript frontend
├── package.json                     # Dependencias raíz
└── index.html                       # HTML principal
```

## 🚀 Instalación y Setup

### Requisitos Previos
- Node.js 18+ y npm/yarn
- Git

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd MinianOrt

# 2. Instalar dependencias del proyecto (frontend + backend)
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
cp backend/.env.example backend/.env.local

# 4. Editar variables importantes
# .env.local - VITE_API_BASE_URL
# backend/.env.local - JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD

# 5. Inicializar base de datos JSON (ya viene creada)
# Las carpetas storage/data/ ya tienen archivos JSON iniciales

# 6. Instalar dependencias backend
cd backend
npm install
cd ..
```

### Desarrollo Local

```bash
# Iniciar frontend + backend simultáneamente
npm run dev

# Alternativamente, en terminales separadas:
# Terminal 1 - Frontend (http://localhost:5173)
npm run dev:frontend

# Terminal 2 - Backend (http://localhost:3000)
npm run dev:backend
```

### Build para Producción

```bash
# Compilar frontend + backend
npm run build

# Los artefactos compilados estarán en:
# - Frontend: ./dist/
# - Backend: ./backend/dist/
```

## 🔐 Autenticación

### Admin Login
- Endpoint: `POST /auth/login`
- Credenciales por defecto:
  - Usuario: `admin`
  - Contraseña: `admin123` (Hash bcrypt en admins.json)

### JWT Token
- Válido por 7 días (configurable en .env)
- Se guarda en localStorage del navegador
- Se envía en header `Authorization: Bearer <token>`

### Cambiar Contraseña de Admin

```bash
# En backend/.env.local, actualizar:
ADMIN_PASSWORD=nueva_contraseña

# Al reiniciar el servidor, se actualizará el hash en storage/data/admins.json
```

## 📡 API REST Endpoints

### Autenticación
```
POST   /auth/login                 # Login admin
POST   /auth/refresh               # Refrescar token (auth req)
```

### Banners (Imágenes destacadas)
```
GET    /banners                    # Obtener banners (públicos)
GET    /banners/:id                # Obtener banner específico
POST   /banners                    # Crear banner (auth req)
PUT    /banners/:id                # Actualizar banner (auth req)
DELETE /banners/:id                # Eliminar banner (auth req)
```

### Noticias
```
GET    /news                       # Obtener noticias (públicas)
GET    /news/featured              # Obtener noticias destacadas
GET    /news/:id                   # Obtener noticia específica
POST   /news                       # Crear noticia (auth req)
PUT    /news/:id                   # Actualizar noticia (auth req)
DELETE /news/:id                   # Eliminar noticia (auth req)
```

### Videos/Reels
```
GET    /reels                      # Obtener videos (públicos)
GET    /reels/featured             # Obtener videos destacados
GET    /reels/:id                  # Obtener video específico
POST   /reels                      # Crear video (auth req)
PUT    /reels/:id                  # Actualizar video (auth req)
DELETE /reels/:id                  # Eliminar video (auth req)
```

### Configuración y Calendario
```
GET    /config/settings            # Obtener configuración app (público)
GET    /config/hebcal/cached       # Obtener eventos calendario (público)
GET    /config/hebcal/config       # Obtener config Hebcal (auth req)
PUT    /config/hebcal/config       # Actualizar config Hebcal (auth req)
GET    /config/hebcal/events       # Refrescar eventos Hebcal (auth req)
PUT    /config/settings            # Actualizar settings (auth req)
```

## 📱 PWA (Progressive Web App)

La aplicación es totalmente instalable como app nativa:

### Características PWA
- ✅ Instalable en iOS y Android
- ✅ Funciona offline (cache-first)
- ✅ Sincronización en background
- ✅ Notificaciones push (preparado)
- ✅ Pantalla de inicio personalizada
- ✅ Tema colors según dispositivo

### Instalar App

**Android (Chrome):**
1. Ir a MinianOrt en navegador
2. Tocar menú (⋮) → "Instalar app"
3. Confirmar

**iOS (Safari):**
1. Ir a MinianOrt en Safari
2. Tocar botón de compartir (↗️)
3. Tocar "Agregar a pantalla de inicio"

## 🎨 Personalización de Estilos

### Color Principal
El color principal es **Beige** (#eeb77c):

```ts
// tailwind.config.ts
colors: {
  primary: { /* Escala de beige */ },
  beige: { /* Alias del primary */ }
}
```

### Dark Mode
```ts
// Zustand store
const { darkMode, toggleDarkMode } = useAppStore();
toggleDarkMode(); // Cambia tema oscuro

// Se guarda en localStorage como 'dark-mode'
```

### Tipografía Hebraica
```css
font-family: font-hebrew; /* David, Frank Ruehl */
font-family: font-sans;   /* Inter, system fonts */
```

## 📅 Integración Hebcal API

### Configuración de Eventos

Los eventos del calendario hebreo se obtienen de: https://www.hebcal.com/hebcal

**Parámetros configurables** (en Dashboard Admin):
- `year` - Año a mostrar
- `latitude/longitude` - Ubicación para zmanim
- `timezone` - Zona horaria
- `showMajor` - Mostrar fiestas mayores
- `showMinor` - Mostrar celebraciones menores
- `showModern` - Mostrar fiestas modernas
- `showZmanim` - Mostrar horarios de rezos
- `language` - Idioma (en/he)

**Cache:**
- TTL configurable (por defecto 86400 segundos = 1 día)
- Archivo: `storage/cache/hebcal-events.json`
- Actualización automática diaria

## 🗂️ Estructura de Datos JSON

### `storage/data/admins.json`
```json
[
  {
    "id": "uuid",
    "username": "admin",
    "passwordHash": "bcrypt_hash",
    "email": "admin@minianort.org",
    "createdAt": "2026-05-18T00:00:00Z",
    "updatedAt": "2026-05-18T00:00:00Z"
  }
]
```

### `storage/data/banners.json`
```json
[
  {
    "id": "uuid",
    "title": "Título del banner",
    "description": "Descripción opcional",
    "imageUrl": "url_de_imagen",
    "thumbnailUrl": "url_thumbnail",
    "link": "url_enlace",
    "order": 1,
    "active": true,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### `storage/config/app-settings.json`
```json
{
  "appName": "MinianOrt",
  "description": "Descripción",
  "primaryColor": "#eeb77c",
  "darkModeEnabled": false,
  "showCalendar": true,
  "showNews": true,
  "showReels": true,
  "maxBanners": 5,
  "updatedAt": "..."
}
```

## 📊 Plan de Desarrollo por Etapas

### FASE 1: MVP (Sprint 1-2)
- [x] Estructura del proyecto
- [x] Backend básico con Express
- [x] Frontend con React Compiler
- [x] Autenticación JWT
- [x] CRUD de contenido (JSON)
- [x] Página de inicio
- [x] Panel admin básico
- [x] PWA manifest

### FASE 2: Características Avanzadas (Sprint 3-4)
- [ ] Upload de imágenes con optimización
- [ ] Editor WYSIWYG para noticias
- [ ] Cron jobs para actualización automática Hebcal
- [ ] Sistema de caché para Hebcal
- [ ] Integración completa Hebcal con parámetros dinámicos
- [ ] Página detalle de noticias
- [ ] Galería de imágenes

### FASE 3: Mobile Optimization (Sprint 5)
- [ ] Responsive design completo
- [ ] Toque y gestos optimizados
- [ ] Performance mobile
- [ ] Bottom navigation mobile
- [ ] Lazy loading de imágenes
- [ ] Virtualization para listas largas

### FASE 4: Mejoras UX/Admin (Sprint 6)
- [ ] Sistema de notificaciones push
- [ ] Búsqueda y filtros
- [ ] Dashboard admin mejorado
- [ ] Reportes y analytics
- [ ] Backup automático de datos

### FASE 5: Producción (Sprint 7)
- [ ] Testing (Jest, Vitest)
- [ ] CI/CD pipeline
- [ ] Monitoring y logging
- [ ] Backup diario automático
- [ ] Documentación API (Swagger)
- [ ] SEO completo

## 🚢 Deploy Estrategia

### Arquitectura Recomendada

```
┌─────────────────────────────────────┐
│        Cloudflare / CDN             │
│  (Cache estático + DDoS)            │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Vercel o Netlify (Frontend)       │
│   - Build automático                │
│   - Edge deployment                 │
│   - SEO friendly                    │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│   Railway o Render (Backend)         │
│   - Node.js server                  │
│   - Auto deploy on push             │
│   - Environment variables           │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│   S3 / Backblaze B2 (Storage)        │
│   - Uploads de imágenes             │
│   - Backups JSON                    │
│   - CDN para multimedia             │
└──────────────────────────────────────┘
```

### Deploy a Vercel (Frontend)

```bash
# 1. Push a GitHub
git add .
git commit -m "Deploy a producción"
git push origin main

# 2. Conectar en Vercel (vercel.com)
# - Seleccionar repo
# - Build: npm run build:frontend
# - Output: dist/

# 3. Añadir variables de entorno
# VITE_API_BASE_URL=https://api.minianort.org
```

### Deploy a Railway o Render (Backend)

```bash
# 1. Crear proyecto en Railway/Render
# 2. Conectar al repositorio GitHub

# 3. Configurar build
# Build command: npm run build:backend && npm run build
# Start command: cd backend && node dist/server.js

# 4. Añadir variables (.env)
NODE_ENV=production
JWT_SECRET=<generar_uuid_seguro>
ADMIN_PASSWORD=<contraseña_fuerte>
PORT=3000
```

### Migración a Base de Datos (Futuro)

La arquitectura actual está preparada para migrar a BD fácilmente:

```ts
// Actuales: services/*Service.ts usan JSON
// Futuro: services/*Service.ts usarán Prisma/TypeORM

// El cambio sería transparente para controllers
// ya que la interfaz de services sigue igual
```

**Opciones recomendadas:**
- PostgreSQL + Prisma (recomendado)
- MongoDB + Mongoose
- Supabase (PostgreSQL managed)
- Fauna DB

## 📚 Documentación Adicional

### Variables de Entorno

**.env.local (Frontend):**
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=MinianOrt
```

**backend/.env.local (Backend):**
```env
NODE_ENV=development
PORT=3000
JWT_SECRET=tu-clave-secreta-super-segura
JWT_EXPIRY=7d
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
HEBCAL_API_URL=https://www.hebcal.com/hebcal
HEBCAL_CACHE_TTL=86400
STORAGE_PATH=./storage
```

### React Compiler

Habilitado automáticamente en:
- `@vitejs/plugin-react` configura el compilador
- `babel-plugin-react-compiler` en package.json
- Se ejecuta en build time

Beneficios:
- ✅ Auto-memoization
- ✅ Reducción de re-renders
- ✅ No requiere `useMemo`/`useCallback`

## 🔍 SEO

La aplicación incluye:
- Meta tags dinámicos en `index.html`
- Open Graph para compartir en redes
- Canonical URLs (implementar en futuro)
- Sitemap.xml (generar en deploy)
- Robots.txt
- Schema.org structured data (futuro)

## 📞 Soporte y Mantenimiento

### Backup de Datos

```bash
# Backup manual
tar -czf backup-$(date +%Y%m%d).tar.gz storage/

# Backup automático (cron job en backend)
0 2 * * * tar -czf /backup/minianort-$(date +\%Y\%m\%d).tar.gz /app/storage/
```

### Logs y Monitoreo

- Error tracking: Sentry (recomendado)
- Analytics: Plausible o Mixpanel
- Performance: Vercel Analytics + Lighthouse

## 📖 APIs Referencias

- [Hebcal API Docs](https://www.hebcal.com/api/intro)
- [Express.js](https://expressjs.com/)
- [React Docs](https://react.dev)
- [TailwindCSS](https://tailwindcss.com/)
- [Zod Docs](https://zod.dev/)

---

**Última actualización:** Mayo 18, 2026
**Autor:** MinianOrt Development Team
**Licencia:** MIT (actualizar según corresponda)
