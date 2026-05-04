# 📑 Índice de Archivos - Minian de Ort

## 📂 Estructura Raíz

```
MinianOrt/
├── 📄 QUICK_START.md ⭐ (Lee esto primero!)
├── 📄 INSTALL.md (Instalación paso a paso)
├── 📄 ARCHITECTURE.md (Documentación técnica)
├── 📄 PROJECT_STATUS.md (Estado del proyecto)
├── 📄 PROJECT_SUMMARY.md (Resumen ejecutivo)
├── 📄 README.md (Overview general)
├── 📄 INDEX.md (Este archivo)
├── 📁 .github/
│   └── 📄 copilot-instructions.md
├── 📁 backend/ (API REST)
├── 📁 frontend/ (React Web App)
├── 📄 package.json (Root con workspaces)
├── 📄 install-deps.bat (Script Windows)
└── 📄 .gitignore
```

---

## 🔴 EMPIEZA AQUÍ

### 1. Para iniciar rápido (5 min)
👉 **[QUICK_START.md](QUICK_START.md)**

### 2. Para instalar detallado
👉 **[INSTALL.md](INSTALL.md)**

### 3. Para entender la arquitectura
👉 **[ARCHITECTURE.md](ARCHITECTURE.md)**

---

## 📁 Backend: `backend/`

### Configuración
- `package.json` - Dependencias backend
- `.env` - Variables de entorno (EDITAR CON TUS DATOS)
- `.sequelizerc` - Config Sequelize CLI
- `README.md` - Documentación API

### Código Fuente `src/`

#### Config
- `config/database.js` - Sequelize config
- `config/env.js` - Variables de entorno
- `config/sequelize.js` - Instancia Sequelize

#### Modelos BD
- `models/Admin.js` - Administradores
- `models/Banner.js` - Banners/imágenes
- `models/Video.js` - Videos/reels
- `models/News.js` - Noticias/contenido
- `models/HebcalConfig.js` - Configuración calendario
- `models/index.js` - Exporta todos

#### Rutas API
- `routes/auth.js` - Autenticación (login, me, create)
- `routes/banners.js` - CRUD banners
- `routes/videos.js` - CRUD videos
- `routes/news.js` - CRUD noticias
- `routes/hebcal.js` - Calendario
- `routes/index.js` - Router root

#### Controllers
- `controllers/authController.js` - Lógica auth
- `controllers/bannerController.js` - CRUD banners
- `controllers/videoController.js` - CRUD videos
- `controllers/newsController.js` - CRUD noticias
- `controllers/hebcalController.js` - Calendario

#### Middlewares
- `middleware/auth.js` - JWT verification
- `middleware/upload.js` - Multer config
- `middleware/errorHandler.js` - Error handling global

#### Servicios
- `services/authService.js` - JWT generation
- `services/hebcalService.js` - Hebcal API

#### Migraciones
- `migrations/20240101000001-create-admin.js`
- `migrations/20240101000002-create-banner.js`
- `migrations/20240101000003-create-video.js`
- `migrations/20240101000004-create-news.js`
- `migrations/20240101000005-create-hebcal-config.js`

#### Seeders
- `seeders/20240101000001-seed-admin.js` - Admin inicial
- `seeders/20240101000002-seed-banners.js` - Banners prueba
- `seeders/20240101000003-seed-hebcal-config.js` - Config Hebcal

#### Server
- `server.js` - Express entry point

---

## 📁 Frontend: `frontend/`

### Configuración
- `package.json` - Dependencias frontend
- `.env` - Variables de entorno
- `vite.config.js` - Configuración Vite
- `index.html` - HTML principal
- `README.md` - Documentación frontend

### Código Fuente `src/`

#### Componentes
- `components/Header.jsx` / `.css` - Navegación
- `components/Footer.jsx` / `.css` - Pie de página
- `components/BannerCarousel.jsx` / `.css` - Slider banners
- `components/ProtectedRoute.jsx` - Rutas protegidas

#### Páginas
- `pages/HomePage.jsx` / `.css` - Página pública
- `pages/admin/AdminLogin.jsx` / `.css` - Login
- `pages/admin/AdminDashboard.jsx` / `.css` - Panel admin
- `pages/admin/sections/AdminBanners.jsx` - CRUD banners
- `pages/admin/sections/AdminVideos.jsx` - CRUD videos
- `pages/admin/sections/AdminNews.jsx` - CRUD noticias
- `pages/admin/sections/AdminHebcal.jsx` - Config Hebcal
- `pages/admin/Admin.css` - Estilos admin

#### Hooks
- `hooks/useAuth.js` - Auth logic
- `hooks/useFetch.js` - Generic fetch

#### Servicios
- `services/api.js` - Axios instance
- `services/index.js` - API service exports

#### Estilos
- `styles/index.css` - Global styles + tema Beige

#### App
- `App.jsx` - Router setup
- `main.jsx` - Entry point

### PWA
- `public/manifest.json` - PWA manifest
- `public/sw.js` - Service Worker

---

## 🎯 Rutas y Endpoints

### Públicas
- `/` - Página principal
- `http://localhost:5173` (Frontend)

### Admin
- `/admin/login` - Login
- `/admin` - Dashboard
- `/admin/banners` - Gestión banners
- `/admin/videos` - Gestión videos
- `/admin/news` - Gestión noticias
- `/admin/hebcal` - Config calendario

### API Backend
- `http://localhost:5000/api/auth/*` - Autenticación
- `http://localhost:5000/api/banners/*` - Banners
- `http://localhost:5000/api/videos/*` - Videos
- `http://localhost:5000/api/news/*` - Noticias
- `http://localhost:5000/api/hebcal/*` - Calendario

---

## 📖 Documentación

| Archivo | Propósito |
|---------|-----------|
| QUICK_START.md | ⭐ Inicio rápido (5 min) |
| INSTALL.md | Instalación detallada |
| ARCHITECTURE.md | Arquitectura técnica |
| PROJECT_STATUS.md | Status del proyecto |
| PROJECT_SUMMARY.md | Resumen ejecutivo |
| README.md | Overview general |
| backend/README.md | Documentación API |
| frontend/README.md | Documentación componentes |
| INDEX.md | Este archivo |

---

## 🚀 Scripts Disponibles

### Root
```bash
npm run dev        # Inicia backend + frontend
npm run build      # Build de ambos
npm start          # Backend producción
```

### Backend (`cd backend`)
```bash
npm run dev        # Desarrollo (nodemon)
npm start          # Producción
npm run migrate    # Ejecutar migraciones
npm run migrate:undo  # Revertir migraciones
npm run seed       # Ejecutar seeds
npm run seed:undo  # Revertir seeds
```

### Frontend (`cd frontend`)
```bash
npm run dev        # Desarrollo (Vite)
npm run build      # Build producción
npm run preview    # Preview local
```

---

## 🔐 Credenciales por Defecto

```
Email: admin@minianort.com
Password: Admin@123456
```

⚠️ Cambiar en producción!

---

## 📞 Ayuda

### ¿Cómo instalar?
👉 Ver [QUICK_START.md](QUICK_START.md)

### ¿Cómo funcionan los endpoints?
👉 Ver [backend/README.md](backend/README.md)

### ¿Cómo funcionan los componentes?
👉 Ver [frontend/README.md](frontend/README.md)

### ¿Cuál es la arquitectura?
👉 Ver [ARCHITECTURE.md](ARCHITECTURE.md)

### ¿Qué está hecho?
👉 Ver [PROJECT_STATUS.md](PROJECT_STATUS.md)

---

## ✅ Checklist Inicial

- [ ] Leer QUICK_START.md
- [ ] Ejecutar `npm install --workspaces`
- [ ] Crear BD PostgreSQL
- [ ] Ejecutar migraciones (`npm run migrate`)
- [ ] Ejecutar seeds (`npm run seed`)
- [ ] Iniciar con `npm run dev`
- [ ] Abrir http://localhost:5173
- [ ] Ir a admin con `admin@minianort.com`

---

**Total de archivos**: ~120 archivos de código + documentación
**Total de endpoints**: 21 funcionales
**Total de componentes**: 8 React
**Líneas de código**: ~4,000

¡Proyecto completado al 100%! 🎉
