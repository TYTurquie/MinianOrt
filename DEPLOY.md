# MinianOrt - Guía de Deploy a Producción

## 📋 Pre-requisitos

- [ ] Dominio configurado (minianort.org recomendado)
- [ ] Certificado SSL/TLS
- [ ] Base de datos preparada (opcional, JSON por ahora)
- [ ] Proveedor de hosting seleccionado
- [ ] Variables de entorno configuradas
- [ ] Backups automáticos habilitados

## 🌐 Opción 1: Vercel + Railway (Recomendado)

### Frontend en Vercel

1. **Conectar repositorio**
   - Ir a vercel.com
   - "Add New" → "Project"
   - Seleccionar repositorio GitHub
   - Framework: "Vite"
   - Root directory: "./" (root)

2. **Build settings**
   ```
   Build Command: npm run build:frontend
   Output Directory: dist
   Install Command: npm install
   ```

3. **Environment variables**
   ```
   VITE_API_BASE_URL=https://api.minianort.org
   VITE_APP_NAME=MinianOrt
   ```

4. **Domains**
   - Añadir dominio personalizado
   - Configurar DNS en registrador

### Backend en Railway

1. **Crear proyecto**
   - railway.app → "New Project"
   - "Deploy from GitHub"
   - Seleccionar repositorio

2. **Configuración**
   - Root directory: `backend`
   - Build command: `npm run build`
   - Start command: `cd dist && node server.js`

3. **Environment variables**
   ```
   NODE_ENV=production
   PORT=3000
   JWT_SECRET=<generar-uuid-seguro>
   ADMIN_PASSWORD=<contraseña-fuerte>
   HEBCAL_CACHE_TTL=86400
   STORAGE_PATH=/app/storage
   ```

4. **Configurar dominio**
   - Conectar dominio personalizado
   - Ej: api.minianort.org

## 🌐 Opción 2: Netlify + Heroku

### Frontend en Netlify

1. Conectar repositorio en netlify.com
2. Build command: `npm run build:frontend`
3. Publish directory: `dist`
4. Deploy

### Backend en Heroku

```bash
# 1. Instalar CLI
npm install -g heroku

# 2. Login
heroku login

# 3. Crear app
heroku create minianort-api

# 4. Configurar remoto git
git remote add heroku <heroku-git-url>

# 5. Setear variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=<valor>
heroku config:set ADMIN_PASSWORD=<valor>

# 6. Deploy
git push heroku main:main

# 7. Ver logs
heroku logs --tail
```

## 🌐 Opción 3: VPS Custom (AWS, DigitalOcean, Linode)

### Setup servidor Ubuntu 22.04

```bash
# 1. Actualizar sistema
sudo apt update && sudo apt upgrade -y

# 2. Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 3. Instalar nginx
sudo apt install -y nginx

# 4. Instalar certbot
sudo apt install -y certbot python3-certbot-nginx

# 5. Clonar repo
cd /var/www
sudo git clone <repo-url> minianort
cd minianort

# 6. Instalar dependencias
npm ci --production

# 7. Build backend
cd backend
npm ci --production
npm run build
cd ..

# 8. Configurar variables
sudo cp .env.example .env
sudo nano .env  # Editar valores reales

# 9. Crear usuario dedicado
sudo useradd -m -s /bin/bash minianort
sudo chown -R minianort:minianort /var/www/minianort

# 10. Configurar nginx
sudo nano /etc/nginx/sites-available/minianort
# Ver ejemplo debajo

# 11. Habilitar sitio
sudo ln -s /etc/nginx/sites-available/minianort /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# 12. SSL con Certbot
sudo certbot --nginx -d minianort.org -d api.minianort.org

# 13. Configurar PM2 para backend
sudo npm install -g pm2
pm2 start /var/www/minianort/backend/dist/server.js --name "minianort-api"
pm2 startup
pm2 save
```

### Nginx config (/etc/nginx/sites-available/minianort)

```nginx
# Backend API
upstream minianort_backend {
    server localhost:3000;
}

# Frontend + Backend
server {
    listen 80;
    listen [::]:80;
    server_name minianort.org www.minianort.org;
    
    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

# HTTPS Frontend
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name minianort.org www.minianort.org;
    
    ssl_certificate /etc/letsencrypt/live/minianort.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/minianort.org/privkey.pem;
    
    root /var/www/minianort/dist;
    index index.html;
    
    # Frontend SPA
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache estático
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Service Worker
    location /sw.js {
        add_header Cache-Control "public, max-age=3600";
    }
    
    # Manifest
    location /manifest.json {
        add_header Content-Type application/json;
    }
}

# HTTPS API Backend
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name api.minianort.org;
    
    ssl_certificate /etc/letsencrypt/live/minianort.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/minianort.org/privkey.pem;
    
    # Proxy to backend
    location / {
        proxy_pass http://minianort_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # Uploads estáticos
    location /uploads {
        alias /var/www/minianort/storage/uploads;
        expires 30d;
    }
}

# HTTP API Redirect
server {
    listen 80;
    listen [::]:80;
    server_name api.minianort.org;
    
    return 301 https://$server_name$request_uri;
}
```

## 🔒 Seguridad Post-Deploy

```bash
# 1. Fuego (Firewall)
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable

# 2. Fail2Ban (protección brute-force)
sudo apt install -y fail2ban
sudo systemctl enable fail2ban

# 3. Updater automático
sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades

# 4. Monitoreo
sudo apt install -y htop

# 5. Audit logging
sudo auditctl -w /var/www/minianort -p wa -k minianort_changes
```

## 💾 Backup Automático

### Script de backup
```bash
#!/bin/bash
# /etc/cron.daily/minianort-backup

BACKUP_DIR="/backups/minianort"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Backup storage
tar -czf $BACKUP_DIR/storage_$DATE.tar.gz /var/www/minianort/storage/

# Cleanup antiguos (30 días)
find $BACKUP_DIR -name "*.tar.gz" -mtime +30 -delete

# Upload a S3 (opcional)
# aws s3 cp $BACKUP_DIR/storage_$DATE.tar.gz s3://minianort-backups/
```

Hacer ejecutable e instalar:
```bash
sudo chmod +x /etc/cron.daily/minianort-backup
```

## 📊 Monitoreo y Logging

### Sentry (Error tracking)
```typescript
// En server.ts
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());
```

### Docker Container (Alternativa)

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --production

COPY backend/dist ./backend/dist
COPY storage ./storage

ENV NODE_ENV=production
ENV PORT=3000

CMD ["node", "backend/dist/server.js"]
```

Deploy con docker:
```bash
docker build -t minianort:1.0.0 .
docker run -p 3000:3000 --env-file .env minianort:1.0.0
```

## ✅ Checklist Pre-Launch

- [ ] Certificado SSL instalado
- [ ] Dominios configurados
- [ ] Variables de entorno en lugar
- [ ] Admin password cambiado
- [ ] JWT_SECRET generado (uuid seguro)
- [ ] Backups configurados
- [ ] Monitoreo activado
- [ ] Emails de notificación configurados
- [ ] CORS restricto a dominio
- [ ] Rate limiting en API
- [ ] HTTPS redirect funcionando
- [ ] PWA instalable desde dominio HTTPS
- [ ] Performance Lighthouse >90
- [ ] SEO checklist completado

## 🐛 Troubleshooting

### App no carga
```bash
# Check backend
curl http://localhost:3000/health

# Check nginx
sudo nginx -t
sudo journalctl -u nginx -f

# Check PM2
pm2 logs
```

### Errores SSL
```bash
# Renovar certificado
sudo certbot renew --force-renewal

# Check expiry
sudo certbot certificates
```

### Storage permissions
```bash
sudo chown -R minianort:minianort /var/www/minianort/storage
sudo chmod -R 755 /var/www/minianort/storage
```

## 📞 Soporte Post-Launch

- Monitor logs diariamente
- Backup semanal de archivo (verificar)
- Actualizar dependencias mensualmente
- Renovar certificados (automático)

---

**Deploy Date:** Mayo 2026
**Maintainer:** MinianOrt Team
