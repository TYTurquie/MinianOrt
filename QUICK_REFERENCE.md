# MinianOrt - Quick Reference Guide

## 📁 Estructura Rápida de Carpetas

```
backend/src/
  ├── controllers/      Backend logic
  ├── services/         Business logic
  ├── routes/          API endpoints
  ├── middleware/      Auth, error handling
  ├── types/           TypeScript types
  ├── validators/      Zod schemas
  ├── utils/           Utilities
  └── server.ts        Entry point

src/
  ├── components/
  │   ├── common/      Reusable components
  │   ├── pages/       Page components
  │   └── admin/       Admin components
  ├── context/         Zustand stores
  ├── services/        API client
  ├── hooks/           Custom hooks
  ├── types/           TypeScript types
  ├── utils/           Frontend utilities
  ├── App.tsx          Root component
  └── main.tsx         Entry point

storage/
  ├── data/            JSON files
  ├── config/          Configuration
  ├── cache/           Cached data
  └── uploads/         User uploads
```

## 🔑 Archivos Clave

### Backend
- `backend/src/server.ts` - Punto de entrada Express
- `backend/src/types/index.ts` - Tipos compartidos
- `backend/src/utils/jwt.ts` - Autenticación
- `backend/src/utils/filesystem.ts` - Persistencia JSON

### Frontend
- `src/App.tsx` - Componente raíz con routing
- `src/context/store.ts` - Estado global Zustand
- `src/services/apiClient.ts` - Cliente HTTP centralizado
- `src/components/common/Navigation.tsx` - Navegación principal

### Config
- `vite.config.ts` - Configuración Vite + React Compiler
- `tailwind.config.ts` - Tema TailwindCSS
- `tsconfig.json` - Config TypeScript
- `package.json` - Dependencias

### Documentación
- [README.md](./README.md) - Overview de proyecto
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Documentación técnica completa
- [DEPLOY.md](./DEPLOY.md) - Guía de deploy

## 🚀 Primeros Pasos

### 1. Instalar dependencias
```bash
npm install
cd backend && npm install && cd ..
```

### 2. Configurar variables (.env.local)
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=MinianOrt
```

### 3. Iniciar desarrollo
```bash
npm run dev
```

### 4. Acceder admin
- URL: http://localhost:5173/admin/login
- Usuario: admin
- Password: admin123

## 📡 API Endpoints por Módulo

### Auth
```
POST /auth/login              {username, password}
POST /auth/refresh            (requiere JWT)
```

### Banners
```
GET  /banners                 → Banner[]
POST /banners                 {title, imageUrl, ...}
PUT  /banners/:id             {campo: valor}
DELETE /banners/:id
```

### News
```
GET  /news                    → News[]
GET  /news/featured           → News[] (destacadas)
GET  /news/:id                → News
POST /news                    {title, content, ...}
PUT  /news/:id                {campo: valor}
DELETE /news/:id
```

### Reels
```
GET  /reels                   → Reel[]
GET  /reels/featured          → Reel[] (destacados)
POST /reels                   {title, videoUrl, ...}
PUT  /reels/:id               {campo: valor}
DELETE /reels/:id
```

### Config
```
GET  /config/settings         → AppSettings
PUT  /config/settings         {campo: valor}
GET  /config/hebcal/cached    → CalendarEvent[]
GET  /config/hebcal/config    → HebcalConfig
PUT  /config/hebcal/config    {año, parámetros, ...}
```

## 🧪 Testing API con cURL

```bash
# Login y obtener token
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' \
  | jq -r '.data.token')

# Obtener banners
curl http://localhost:3000/banners

# Crear banner (requiere token)
curl -X POST http://localhost:3000/banners \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mi Banner",
    "imageUrl": "https://...",
    "order": 1,
    "active": true
  }'
```

## 🛠️ Componentes Frontend Principales

### Navigation
- Logo + enlaces a secciones
- Dark mode toggle
- Admin login/logout
- Responsive mobile menu

### HeroSection
- Carousel de banners con Swiper
- Auto-play cada 5 segundos
- Overlay con título y descripción

### NewsGrid
- Grid de 3 columnas (responsive)
- Lazy loading de imágenes
- Tags y metadata
- Link a detalle de noticia

### Calendar
- Calendario mensual
- Eventos del Hebcal
- Próximos eventos listados
- Navegación mes anterior/siguiente

### Layout
- Dark mode wrapper
- Meta tags PWA
- Service Worker registration

## 🎨 Personalización

### Color Beige (Primary)
```css
/* tailwind.config.ts */
primary-600: #eaa857
primary-100: #fae8d3
```

### Tipografía Hebraica
```tsx
<h1 className="font-hebrew">Título en Hebreo</h1>
```

### Dark Mode
```tsx
const { darkMode, toggleDarkMode } = useAppStore();
```

## 🔐 Seguridad y Checklist

- [x] JWT authentication
- [x] Password hashing (bcrypt)
- [x] Input validation (Zod)
- [x] CORS configured
- [x] TypeScript type-safe
- [x] .env variables por ambiente
- [ ] Rate limiting (implementar)
- [ ] HTTPS en producción
- [ ] Backup automático
- [ ] Monitoring (Sentry)

## 📱 PWA Features

- ✅ Instalable en iOS/Android
- ✅ Offline support
- ✅ Service Worker
- ✅ Web App Manifest
- ✅ Push notifications (preparado)
- ✅ Background sync (preparado)

## 🚢 Deploy Quick Links

- [Vercel Frontend](https://vercel.com)
- [Railway Backend](https://railway.app)
- [Netlify Frontend](https://netlify.com)
- [Heroku Backend](https://heroku.com)

Ver [DEPLOY.md](./DEPLOY.md) para instrucciones completas.

## 🐛 Common Issues

### Port 3000/5173 ya en uso
```bash
# Kill proceso
lsof -ti:3000 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

### Module not found
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Storage folder permisos
```bash
# Fix permissions
chmod -R 755 storage/
```

### CORS error
```
// Verificar en backend/.env
BACKEND_URL=http://localhost:3000
```

## 📚 Stack Versions

```json
{
  "react": "19.2.6",
  "react-dom": "19.2.6",
  "react-router-dom": "6.20.0",
  "typescript": "6.0.2",
  "vite": "8.0.12",
  "tailwindcss": "3.4.0",
  "zustand": "4.4.1",
  "express": "4.18.2",
  "axios": "1.6.0",
  "zod": "3.22.4"
}
```

## 🔗 Recursos

- React Compiler: https://react.dev/blog/2024/12/05/react-19-prepares-server-components
- TailwindCSS: https://tailwindcss.com/
- Zustand: https://github.com/pmndrs/zustand
- Vite: https://vitejs.dev/
- Express: https://expressjs.com/
- Zod: https://zod.dev/
- Hebcal: https://www.hebcal.com/api

## 💡 Tips & Tricks

1. **React DevTools:** Instalar extensión browser para debug
2. **Network tab:** Ver requests en Chrome DevTools
3. **Service Worker:** Desactivar en devtools si hay problemas
4. **Hot reload:** Automático en Vite, editar archivos
5. **Type checking:** `tsc --noEmit` antes de push

---

**Última actualización:** Mayo 2026
**Version:** 1.0.0
