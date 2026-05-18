# MinianOrt 🕎

**Plataforma Web Full Stack Moderna para la Comunidad del Minian de Ort**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-18+-brightgreen)

---

## 🌟 Características Principales

### 🎯 Frontend
- **React 19** con compilador automático integrado
- **Vite** para desarrollo ultrarrápido
- **TailwindCSS** con tema personalizado (Beige)
- **PWA** - Instalable en iOS y Android
- **Responsive** - Mobile-first design
- **State Management** - Zustand para estado global
- **Type-Safe** - TypeScript en todo el proyecto

### 🔧 Backend
- **Express.js** - REST API robusto
- **Node.js** - Runtime moderno
- **TypeScript** - Código tipado y seguro
- **JWT** - Autenticación segura
- **Zod** - Validación de datos
- **Persistencia JSON** - Listo para migrar a BD

### 👨‍💼 Panel Admin
- Login seguro con JWT
- CRUD para contenido (Banners, Noticias, Videos)
- Gestión de calendario hebreo
- Configuración dinámica de parámetros Hebcal

### 📱 Experiencia Mobile
- App instalable (PWA)
- Offline-first con service workers
- Sincronización automática
- Notificaciones push (preparado)

---

## 🚀 Quick Start

### Requisitos
- Node.js 18+
- npm o yarn

### Instalación (3 pasos)

```bash
# 1️⃣ Clonar y entrar
git clone <repo-url>
cd MinianOrt

# 2️⃣ Instalar dependencias
npm install

# 3️⃣ Iniciar desarrollo
npm run dev
```

- 🌐 Frontend: http://localhost:5173
- 🔌 Backend: http://localhost:3000

### Admin Login
- Usuario: `admin`
- Contraseña: `admin123`

---

## 📁 Estructura Rápida

```
MinianOrt/
├── backend/              # Node.js + Express API
├── src/                  # React Frontend
├── storage/              # JSON data + uploads
├── public/               # Static files + PWA
└── ARCHITECTURE.md       # Documentación completa
```

---

## 📖 Documentación

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Documentación técnica completa
  - Stack tecnológico detallado
  - Estructura del proyecto
  - API endpoints
  - Plan de desarrollo
  - Estrategia de deploy

## 🛠️ Comandos Útiles

```bash
# Desarrollo
npm run dev              # Frontend + Backend simultáneamente
npm run dev:frontend    # Solo frontend
npm run dev:backend     # Solo backend

# Build
npm run build           # Build completo (frontend + backend)
npm run build:frontend  # Build solo frontend
npm run build:backend   # Build solo backend

# Calidad
npm run lint            # Ejecutar eslint

# Producción
npm start               # Ejecutar backend compilado
npm run preview         # Preview de frontend build
```

---

## 🏗️ Arquitectura Moderna

```
┌─────────────────────────────────────┐
│    React + Vite + React Compiler   │
│         Frontend (5173)             │
└─────────────┬───────────────────────┘
              │ API Calls (Axios)
┌─────────────▼───────────────────────┐
│   Express + TypeScript API         │
│      Backend (3000)                 │
└─────────────┬───────────────────────┘
              │
┌─────────────▼───────────────────────┐
│   JSON Files + File System          │
│   (Listo para migrar a BD)          │
└─────────────────────────────────────┘
```

---

## 🔐 Seguridad

✅ **JWT Authentication** - Tokens seguros con expiración
✅ **Password Hashing** - Bcrypt para contraseñas
✅ **Input Validation** - Zod schemas en backend
✅ **CORS Configurado** - Control de origen
✅ **Type Safety** - TypeScript en todo el código
✅ **Environment Variables** - Configuración segura

---

## 📱 PWA (Progressive Web App)

Instala como app nativa:

**Android:**
1. Abre en Chrome
2. Menú (⋮) → Instalar app

**iOS:**
1. Abre en Safari
2. Compartir (↗️) → Agregar a pantalla de inicio

---

## 🎨 Personalizacion

### Color Principal
Color Beige personalizado en TailwindCSS:
```css
primary-600: #eaa857    /* Color principal */
```

### Dark Mode
Toggle integrado en navegación:
```tsx
const { darkMode, toggleDarkMode } = useAppStore();
toggleDarkMode();
```

### Tipografía
- Hebrea: `font-hebrew` (David, Frank Ruehl)
- Inglés: `font-sans` (Inter, system fonts)

---

## 📊 API Endpoints

### Público
```
GET    /banners                    # Banners activos
GET    /news                       # Todas las noticias
GET    /news/featured              # Noticias destacadas
GET    /reels                      # Videos
GET    /reels/featured             # Videos destacados
GET    /config/settings            # Configuración app
GET    /config/hebcal/cached       # Eventos calendario
```

### Admin (Requiere JWT)
```
POST   /auth/login                 # Login
POST   /banners                    # Crear banner
PUT    /banners/:id                # Actualizar banner
DELETE /banners/:id                # Eliminar banner
POST   /news                       # Crear noticia
PUT    /config/settings            # Actualizar configuración
```

[Ver todos los endpoints →](./ARCHITECTURE.md#-api-rest-endpoints)

---

## 🚢 Deploy

### Frontend (Vercel/Netlify)
- Auto-deploy on push
- Build: `npm run build:frontend`
- Output: `dist/`

### Backend (Railway/Render)
- Build: `npm run build:backend`
- Start: `cd backend && node dist/server.js`
- Node 18+

[Deploy completo →](./ARCHITECTURE.md#-deploy-estrategia)

---

## 📅 Integración Hebcal

Calendario hebreo con eventos automáticos:
- Fiestas mayores y menores
- Zmanim (horarios de rezos)
- Fechas importantes
- Cache automático de 24 horas
- Parámetros configurables por admin

[Configuración Hebcal →](./ARCHITECTURE.md#-integración-hebcal-api)

---

## 📚 Stack Resumido

| Aspecto | Tecnología |
|---------|-----------|
| Frontend | React 19 + Vite + TypeScript |
| Backend | Express + TypeScript |
| Estilos | TailwindCSS + CSS variables |
| Estado | Zustand |
| Routing | React Router v6 |
| Cliente HTTP | Axios |
| Validación | Zod |
| Autenticación | JWT + Bcrypt |
| Persistencia | JSON Files |
| PWA | Service Workers |
| Año | 2026 ✨ |

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea un branch para tu feature (`git checkout -b feature/Amazing`)
3. Commit tus cambios (`git commit -m 'Add Amazing feature'`)
4. Push al branch (`git push origin feature/Amazing`)
5. Abre un Pull Request

---

## 📝 Variables de Entorno

Copiar `.env.example` a `.env.local` y configurar:

```bash
# Frontend (.env.local)
VITE_API_BASE_URL=http://localhost:3000/api

# Backend (backend/.env.local)
JWT_SECRET=tu-clave-super-segura
ADMIN_PASSWORD=admin123
```

---

## 🔗 Links Útiles

- [📖 Documentación Técnica](./ARCHITECTURE.md)
- [🌐 Hebcal API](https://www.hebcal.com/api)
- [⚛️ React Docs](https://react.dev)
- [✨ Vite](https://vite.dev)
- [💨 TailwindCSS](https://tailwindcss.com/)

---

## 📞 Soporte

Para preguntas o problemas:
- 📧 Email: info@minianort.org
- 🐛 Issues: [GitHub Issues](../../issues)
- 💬 Discussions: [GitHub Discussions](../../discussions)

---

## 📄 Licencia

Este proyecto está bajo licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

---

## 🙏 Agradecimientos

- La comunidad del Minian de Ort
- Hebcal por proporcionar datos de calendario hebreo
- Comunidad open-source de React y Node.js

---

**MinianOrt** - Conectando comunidades, preservando tradiciones. 🕎✨
npm installnpm installnpm installnpm installnpm installnpm installnpm run dev
