# 🚀 Quick Start - Minian de Ort

La aplicación **está completamente desarrollada**. Solo necesitas seguir estos pasos para ejecutarla localmente.

## ⚡ Inicio en 5 minutos

### 1️⃣ Instalar Dependencias (1 minuto)

```bash
# Windows
install-deps.bat

# macOS / Linux
npm install --workspaces
```

### 2️⃣ Crear BD PostgreSQL (1 minuto)

Abre PostgreSQL CLI (psql):

```sql
CREATE DATABASE minian_ort_dev;
```

### 3️⃣ Configurar Variables Entorno (1 minuto)

Ya existen archivos `.env` pre-configurados en:
- `backend/.env` ✅
- `frontend/.env` ✅

Si necesitas cambiarlas, usa los valores por defecto (son correctos).

### 4️⃣ Migraciones y Datos (1 minuto)

```bash
cd backend
npm run migrate
npm run seed
cd ..
```

### 5️⃣ Iniciar Servidor (1 minuto)

```bash
npm run dev
```

## ✅ Verificar que todo funciona

Abre en tu navegador:

1. **Frontend:** http://localhost:5173 ✅
2. **Admin Login:** http://localhost:5173/admin/login ✅
3. **API Health:** http://localhost:5000/health ✅

## 🔓 Credenciales Admin

```
Email: admin@minianort.com
Password: Admin@123456
```

## 📝 Qué puedes hacer ahora

### En la página pública (http://localhost:5173):
- ✅ Ver página principal
- ✅ Ver carousel de banners
- ✅ Ver calendario hebreo
- ✅ Ver videos destacados
- ✅ Ver noticias

### En el admin (http://localhost:5173/admin):
- ✅ Crear/editar/eliminar banners
- ✅ Crear/editar/eliminar videos
- ✅ Crear/editar/eliminar noticias
- ✅ Configurar calendar hebreo

## 🐛 Problemas Comunes

### "Cannot find module 'express'"
```bash
cd backend
npm install
```

### "Connection refused" a PostgreSQL
- Verificar PostgreSQL esté corriendo
- Verificar credenciales en `backend/.env`

### "Port 5000 already in use"
Cambiar en `backend/.env`:
```env
PORT=5001
```

### "Port 5173 already in use"
Vite automáticamente usará el próximo puerto disponible

## 📚 Documentación Detallada

- **INSTALL.md** - Instalación paso a paso
- **ARCHITECTURE.md** - Arquitectura técnica
- **PROJECT_STATUS.md** - Estado del proyecto
- **backend/README.md** - API endpoints
- **frontend/README.md** - Componentes

## 🎯 Próximos Pasos

1. ✅ Instalar dependencias
2. ✅ Crear BD
3. ✅ Ejecutar migraciones
4. 👉 Iniciar servidores (`npm run dev`)
5. 👉 Explorar la interfaz
6. 👉 Crear contenido en admin

## 💡 Tips

- Frontend auto-recompila al guardar (HMR)
- Backend reinicia automáticamente con cambios (nodemon)
- DB migraciones reversibles con `npm run migrate:undo`
- Service Worker cacheador para PWA

¡Listo! 🎉 Disfruta explorando Minian de Ort.
