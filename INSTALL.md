# 🚀 Guía de Instalación - Minian de Ort

## Prerequisitos

- ✅ Node.js ≥ 16
- ✅ PostgreSQL ≥ 12
- ✅ npm o yarn

## Paso 1: Instalar Dependencias

### Opción A: npm workspaces (Recomendado)
```bash
npm install --workspaces
```

### Opción B: Instalación Manual
```bash
# Backend
cd backend
npm install
cd ..

# Frontend
cd frontend  
npm install
cd ..
```

### Opción C: Script Batch (Windows)
```bash
install-deps.bat
```

## Paso 2: Configurar PostgreSQL

### En PostgreSQL CLI:
```sql
CREATE DATABASE minian_ort_dev;
```

### Verificar conexión:
```sql
\c minian_ort_dev
```

## Paso 3: Variables de Entorno

### Backend (`backend/.env`)
```env
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=minian_ort_dev
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your-secret-key-change-in-production-2024
JWT_EXPIRATION=7d
PORT=5000
NODE_ENV=development
HEBCAL_API_URL=https://www.hebcal.com/hebcal
UPLOAD_DIR=uploads
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

## Paso 4: Migraciones y Seeds

```bash
cd backend
npm run migrate
npm run seed
cd ..
```

### Credenciales por defecto:
- **Email:** admin@minianort.com
- **Password:** Admin@123456

## Paso 5: Iniciar Servidores

### Opción A: Concurrentemente (root)
```bash
npm run dev
```

Acceso:
- 🌐 Frontend: http://localhost:5173
- 🔌 Backend: http://localhost:5000
- 🔐 Admin: http://localhost:5173/admin/login

### Opción B: Separadamente

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

## ✅ Verificación

1. ✅ Frontend cargando en http://localhost:5173
2. ✅ Backend respondiendo en http://localhost:5000/health
3. ✅ Podés iniciar sesión con admin@minianort.com
4. ✅ Puedes ver el calendario hebreo en la página principal

## 🔧 Scripts Disponibles

### Root
```bash
npm run dev        # Inicia backend + frontend
npm run build      # Build de ambos
npm start          # Solo backend en producción
```

### Backend (`cd backend`)
```bash
npm run dev        # Desarrollo con nodemon
npm start          # Producción
npm run migrate    # Ejecutar migraciones
npm run migrate:undo  # Revertir migraciones
npm run seed       # Crear datos iniciales
npm run seed:undo  # Revertir seeds
```

### Frontend (`cd frontend`)
```bash
npm run dev        # Desarrollo
npm run build      # Build prod
npm run preview    # Preview build local
```

## 🐛 Troubleshooting

### Error: "Cannot find module 'express'"
```bash
cd backend && npm install
```

### Error: "connection refused" a PostgreSQL
- ✅ Verificar que PostgreSQL esté corriendo
- ✅ Verificar credenciales en `.env`
- ✅ Verificar base de datos existe

### Error: "Port 5000 already in use"
```bash
# Cambiar en backend/.env
PORT=5001
```

### Error: "Port 5173 already in use"
Vite usará el siguiente puerto disponible automáticamente

## 📖 Documentación Detallada

- [Backend README](backend/README.md) - API endpoints y configuración
- [Frontend README](frontend/README.md) - Componentes y PWA
- [README Principal](README.md) - Arquitectura general

## 🎯 Próximos Pasos

1. Acceder a http://localhost:5173/admin/login
2. Iniciar sesión con admin@minianort.com / Admin@123456
3. Crear primers banners, noticias, videos
4. Explorar el panel de administración
5. Revisar la página pública

¡Listo! 🎉
