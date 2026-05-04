# 📊 Documentación Técnica - Minian de Ort

## Arquitectura General

```
┌─────────────────────────────────────────────────────┐
│                    NAVEGADOR / PWA                   │
└─────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────┐
│         FRONTEND (React + Vite)                     │
│  - Pages (HomePage, AdminPages)                     │
│  - Components (Header, BannerCarousel, etc)        │
│  - Hooks (useAuth, useFetch)                       │
│  - Services (API Client)                           │
└─────────────────────────────────────────────────────┘
                            │
                    HTTP/HTTPS
                            │
                            ↓
┌─────────────────────────────────────────────────────┐
│        BACKEND (Express + Node.js)                   │
│  ┌────────────────────────────────────────────────┐ │
│  │ Routes: /api/auth, /banners, /videos, /news    │ │
│  └────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────┐ │
│  │ Controllers: authController, bannerController  │ │
│  └────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────┐ │
│  │ Middleware: auth (JWT), upload (Multer)        │ │
│  └────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────┐ │
│  │ Services: authService, hebcalService           │ │
│  └────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
                            │
                 SQL / PostgreSQL
                            │
                            ↓
┌─────────────────────────────────────────────────────┐
│         DATABASE (PostgreSQL + Sequelize)           │
│  - admins, banners, videos, news, hebcal_configs   │
└─────────────────────────────────────────────────────┘
                            │
                      HTTP (Hebcal API)
                            │
                            ↓
┌─────────────────────────────────────────────────────┐
│     EXTERNAL: Hebcal Calendar API                   │
│     https://www.hebcal.com/hebcal                  │
└─────────────────────────────────────────────────────┘
```

## Backend - Stack

### Tecnologías
- **Express**: Framework web
- **Sequelize**: ORM PostgreSQL
- **JWT**: Autenticación stateless
- **bcryptjs**: Hash de contraseñas
- **Multer**: Upload de archivos
- **Axios**: HTTP client para Hebcal

### Estructura Files
```
backend/src/
├── config/
│   ├── database.js     # Config Sequelize
│   ├── env.js          # Variables env
│   └── sequelize.js    # Instancia DB
├── models/
│   ├── Admin.js        # Administradores
│   ├── Banner.js       # Banners/imágenes
│   ├── Video.js        # Videos/reels
│   ├── News.js         # Noticias
│   ├── HebcalConfig.js # Config calendario
│   └── index.js        # Exporta todos
├── routes/
│   ├── auth.js         # Auth endpoints
│   ├── banners.js      # Banner CRUD
│   ├── videos.js       # Video CRUD
│   ├── news.js         # News CRUD
│   ├── hebcal.js       # Calendar endpoints
│   └── index.js        # Router root
├── controllers/
│   ├── authController.js
│   ├── bannerController.js
│   ├── videoController.js
│   ├── newsController.js
│   └── hebcalController.js
├── middleware/
│   ├── auth.js         # JWT verificación
│   ├── upload.js       # Multer config
│   └── errorHandler.js # Error handling
├── services/
│   ├── authService.js  # JWT generation
│   └── hebcalService.js # Fetch Hebcal
├── migrations/         # DB schema changes
├── seeders/           # DB initial data
└── server.js          # Entry point
```

### Flujo de Autenticación

```
1. POST /api/auth/login
   ↓ (email, password)
2. Admin.findOne({ email })
   ↓
3. comparePassword(password)
   ↓ (bcryptjs)
4. generateToken(admin)
   ↓ (JWT)
5. Return { token, admin }
```

### Modelos Sequelize

#### Admin
```javascript
Model: Admin
Table: admins
- id: UUID (PK)
- email: String (unique, indexed)
- password: String (bcrypted)
- fullName: String
- isActive: Boolean
- timestamps
```

#### Banner
```javascript
Model: Banner
Table: banners
- id: UUID (PK)
- title: String
- description: Text
- imageUrl: String
- imagePath: String (local file)
- order: Integer (sort)
- isActive: Boolean
- timestamps
```

#### Video
```javascript
Model: Video
Table: videos
- id: UUID (PK)
- title: String
- description: Text
- videoUrl: String
- thumbnailUrl: String
- type: Enum(youtube, vimeo, uploaded)
- order: Integer
- isActive: Boolean
- timestamps
```

#### News
```javascript
Model: News
Table: news
- id: UUID (PK)
- title: String
- content: Text (full article)
- excerp: String (short summary)
- imageUrl: String
- imagePath: String
- featured: Boolean
- publishedAt: Date
- isActive: Boolean
- timestamps
```

#### HebcalConfig
```javascript
Model: HebcalConfig
Table: hebcal_configs
- id: UUID (PK)
- year: Integer
- geonameid: String (location ID)
- showMajor: Boolean
- showMinor: Boolean
- showModern: Boolean
- showZmanim: Boolean
- daysInAdvance: Integer
- cachedData: JSON (API response)
- lastUpdated: Date (cache timestamp)
- timestamps
```

## Frontend - Stack

### Tecnologías
- **React 18**: UI library
- **React Router**: Routing
- **Vite**: Build tool
- **Axios**: HTTP client
- **CSS3**: Styling (Global + Module)
- **Service Workers**: PWA offline

### Estructura Files
```
frontend/src/
├── components/
│   ├── Header.jsx/.css
│   ├── Footer.jsx/.css
│   ├── BannerCarousel.jsx/.css
│   ├── ProtectedRoute.jsx
│   └── admin/        # Future admin components
├── pages/
│   ├── HomePage.jsx/.css (Landing)
│   ├── admin/
│   │   ├── AdminLogin.jsx/.css
│   │   ├── AdminDashboard.jsx/.css
│   │   └── sections/
│   │       ├── AdminBanners.jsx
│   │       ├── AdminVideos.jsx
│   │       ├── AdminNews.jsx
│   │       └── AdminHebcal.jsx
│   └── newsDetail/   # Future: detail page
├── hooks/
│   ├── useAuth.js    # Auth logic
│   └── useFetch.js   # Generic fetch
├── services/
│   ├── api.js        # Axios instance + interceptor
│   └── index.js      # Service exports
├── styles/
│   └── index.css     # Global styles + theme
├── assets/           # Images, fonts (future)
├── App.jsx           # Router setup
└── main.jsx          # Entry point
```

### Hooks Personalizados

#### useAuth
```javascript
const { isAuthenticated, admin, loading, login, logout } = useAuth()

// Internals:
- Valida token al montar
- Maneja login/logout
- Persiste token en localStorage
- Solo se ejecuta once por sesión
```

#### useFetch
```javascript
const { data, loading, error, refetch } = useFetch(apiCall)

// Internals:
- Ejecuta API call al montar
- Retorna data, loading, error
- Permite refetch manual
- Reutilizable para cualquier endpoint
```

### Flujo de Login Admin

```
1. AdminLogin.jsx → form
   ↓
2. useAuth().login(email, password)
   ↓
3. authService.login()
   ↓
4. POST /api/auth/login
   ↓ Backend
5. Response: { token, admin }
   ↓
6. localStorage.token = token
   ↓
7. Navigate(/admin)
   ↓ ProtectedRoute
8. AdminDashboard
```

### Colores Tema

```css
--color-beige: #F5F5DC;
--color-dark-beige: #D2B48C;
--color-dark: #2c2c2c;
--color-white: #ffffff;
--color-accent: #8B7355;
--color-light-gray: #f5f5f5;
--color-border: #e0e0e0;
```

## PWA Features

### Manifest.json
```json
{
  "name": "Minian de Ort",
  "display": "standalone",      // Full app
  "start_url": "/",
  "theme_color": "#F5F5DC",
  "background_color": "#ffffff",
  "icons": [192x192, 512x512]
}
```

### Service Worker
- Cachea assets en install
- Fetch intercept para offline
- Background sync (future)

### Instalable en:
- ✅ Mobile browsers
- ✅ Desktop Chrome/Edge
- ✅ PWA desktop app

## API Endpoints

### Autenticación
```
POST   /api/auth/login      - Login
GET    /api/auth/me         - Current admin (JWT)
POST   /api/auth/admin      - Create admin (JWT)
```

### Banners (Public + Admin CRUD)
```
GET    /api/banners         - List
GET    /api/banners/:id     - Get one
POST   /api/banners         - Create (JWT, upload)
PUT    /api/banners/:id     - Update (JWT, upload)
DELETE /api/banners/:id     - Delete (JWT)
```

### Videos (Public + Admin CRUD)
```
GET    /api/videos          - List
GET    /api/videos/:id      - Get one
POST   /api/videos          - Create (JWT)
PUT    /api/videos/:id      - Update (JWT)
DELETE /api/videos/:id      - Delete (JWT)
```

### News (Public + Admin CRUD)
```
GET    /api/news            - List all
GET    /api/news/featured   - Featured only
GET    /api/news/:id        - Get one
POST   /api/news            - Create (JWT, upload)
PUT    /api/news/:id        - Update (JWT, upload)
DELETE /api/news/:id        - Delete (JWT)
```

### Hebcal Calendar
```
GET    /api/hebcal/calendar - Get events (cached)
GET    /api/hebcal/config   - Get settings
PUT    /api/hebcal/config   - Update (JWT)
```

## Flujo de Datos: Crear Banner

```
Frontend (AdminBanners.jsx)
  ↓ handleSubmit
  ↓ bannerService.create(formData)
  ↓ POST /api/banners (JWT header + FormData)
Backend (routes/banners.js)
  ↓ authMiddleware - Verify JWT
  ↓ uploadMiddleware - Handle file
  ↓ bannerController.createBanner
  ↓ Banner.create(data)
  ↓ INSERT INTO banners
Database (PostgreSQL)
  ↓ Row inserted
Backend Response
  ↓ { id, title, imageUrl, ... }
Frontend
  ↓ Alert success
  ↓ loadBanners() - Refetch list
```

## Caching Hebcal

### Flujo
```
GET /api/hebcal/calendar
  ↓ HebcalController.getHebcalData()
  ↓ Check config.lastUpdated
  ↓ Is < 24 hours?
    ├─ YES: Return config.cachedData
    └─ NO: fetchHebcalData(config)
        ↓ Call Hebcal API
        ↓ config.cachedData = data
        ↓ config.lastUpdated = now
        ↓ config.save()
        ↓ Return data
```

### Configuración
```javascript
// Parámetros Hebcal personalizables:
- year: Integer (default: current)
- geonameid: String (default: 3435910 = Buenos Aires)
- showMajor: Boolean
- showMinor: Boolean
- showModern: Boolean (holidays modernos)
- showZmanim: Boolean (prayer times)
- daysInAdvance: Integer (look-ahead days)
```

## Security

### Authentication
- JWT: Tokens con expiración (7d default)
- Passwords: bcryptjs hash (10 salt rounds)
- Protected routes: ProtectedRoute component + authMiddleware

### Authorization
- Solo admins pueden editar contenido
- Public content readable por todos
- Admin actions logged (future)

### File Upload
- Multer: Validación de tipo
- Límite: 50MB
- Allowed: `jpeg|jpg|png|gif|mp4|webm`
- Path: `/uploads/<filename>`

### CORS
- Configurado en backend Express

## Error Handling

### Frontend
- Try/catch en servicios
- Alert de errores al usuario
- HTTP status validation

### Backend
- errorHandler middleware
- Custom error messages
- Stack traces en dev

## Testing (Recomendado)

### Backend
```bash
# Instalar
npm install --save-dev jest supertest

# Probar endpoints
npm test
```

### Frontend
```bash
# Instalar
npm install --save-dev vitest testing-library

# Probar componentes
npm run test
```

## Deploy

### Variables Producción
```env
NODE_ENV=production
DB_HOST=prod-db-url
DB_PASSWORD=strong-password
JWT_SECRET=strong-secret
CORS_ORIGIN=https://minianort.com
PORT=80
```

### Backend Deploy (Render, Heroku)
```bash
npm install --production
NODE_ENV=production npm start
```

### Frontend Deploy (Vercel, Netlify)
```bash
npm run build
# Servir carpeta 'dist' con cache headers
```

## Roadmap Futuro

- [ ] Notificaciones push
- [ ] Sistema de usuarios públicos
- [ ] Comentarios en noticias
- [ ] Galería de fotos
- [ ] Formulario de contacto
- [ ] Analytics
- [ ] Multilingual support
- [ ] Admin email notifications
