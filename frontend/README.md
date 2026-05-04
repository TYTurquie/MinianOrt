# Minian de Ort - Frontend

React + Vite frontend para la plataforma Minian de Ort con soporte PWA.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Build

```bash
npm run build
```

## Características

- ✅ Diseño responsive (mobile-first)
- ✅ PWA instalable
- ✅ Cacheo de contenido offline
- ✅ Integración con API REST
- ✅ Panel admin seguro con JWT
- ✅ Colores Beige configurable
- ✅ Componentes React reutilizables

## Estructura de Carpetas

```
src/
  components/       # Componentes reutilizables
  pages/           # Páginas principales
    admin/         # Sección administración
      sections/    # Componentes admin (CRUD)
  hooks/           # Custom hooks (useAuth, useFetch)
  services/        # Servicios API
  styles/          # Estilos globales
```

## Variables de Entorno

```env
VITE_API_URL=http://localhost:5000/api
```

## Rutas

- `/` - Página principal pública
- `/admin/login` - Login de administradores
- `/admin` - Dashboard admin
- `/admin/banners` - Gestión de banners
- `/admin/videos` - Gestión de videos
- `/admin/news` - Gestión de noticias
- `/admin/hebcal` - Configuración calendario hebreo

## PWA

La aplicación es instalable como PWA en navegadores modernos:

1. Abre la app en el navegador
2. En el menú del navegador, selecciona "Instalar app"
3. La app se instalará como una aplicación nativa
