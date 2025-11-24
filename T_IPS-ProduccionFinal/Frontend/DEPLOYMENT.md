# 🚀 Deployment Guide - Teleconsultas IPS Frontend

## 📋 Pre-deployment Checklist

- [ ] Todas las pruebas pasan correctamente
- [ ] No hay errores de linting
- [ ] Variables de entorno configuradas
- [ ] Build de producción funciona localmente
- [ ] Performance optimizado (Lighthouse score > 90)
- [ ] SEO optimizado
- [ ] Accesibilidad verificada
- [ ] Responsive en todos los dispositivos
- [ ] Cross-browser testing completado

## 🔧 Configuración de Entorno

### Variables de Entorno

Crear archivo `.env.production`:

```env
VITE_API_URL=https://api.teleconsultasips.com/api
VITE_ENV=production
VITE_APP_NAME=Teleconsultas IPS
VITE_APP_VERSION=1.0.0
```

## 📦 Build para Producción

### Build Local

```bash
# Instalar dependencias
npm install --legacy-peer-deps

# Build de producción
npm run build

# Previsualizar build
npm run preview
```

El build genera archivos optimizados en la carpeta `dist/`:
- HTML minificado
- CSS con PostCSS y Autoprefixer
- JavaScript con tree-shaking y code splitting
- Assets optimizados y comprimidos

### Optimizaciones Automáticas

- **Code Splitting**: Carga lazy de componentes
- **Tree Shaking**: Eliminación de código no usado
- **Minificación**: HTML, CSS y JS minificados
- **Asset Optimization**: Imágenes optimizadas
- **Gzip Compression**: Archivos comprimidos

## 🐳 Docker Deployment

### Build de Imagen Docker

```bash
# Build de imagen
docker build -t teleconsultas-frontend:latest .

# Tag para registry
docker tag teleconsultas-frontend:latest registry.example.com/teleconsultas-frontend:latest

# Push a registry
docker push registry.example.com/teleconsultas-frontend:latest
```

### Docker Compose

```yaml
version: '3.8'

services:
  frontend:
    image: teleconsultas-frontend:latest
    container_name: teleconsultas-frontend
    ports:
      - "80:80"
      - "443:443"
    environment:
      - NODE_ENV=production
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
      - ./ssl:/etc/nginx/ssl
    restart: unless-stopped
    networks:
      - teleconsultas-network
    healthcheck:
      test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost/"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

networks:
  teleconsultas-network:
    driver: bridge
```

### Ejecutar con Docker Compose

```bash
docker-compose up -d
```

## 🌐 Nginx Configuration

### Configuración Básica

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name teleconsultasips.com www.teleconsultasips.com;
    
    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name teleconsultasips.com www.teleconsultasips.com;

    # SSL Configuration
    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' https:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: https:; font-src 'self' data: https:; connect-src 'self' https:;" always;

    # Root and Index
    root /usr/share/nginx/html;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;

    # Cache Control
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA Routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API Proxy (opcional)
    location /api/ {
        proxy_pass https://api.teleconsultasips.com/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Health Check
    location /health {
        access_log off;
        return 200 "healthy\n";
        add_header Content-Type text/plain;
    }

    # Error Pages
    error_page 404 /index.html;
    error_page 500 502 503 504 /50x.html;
}
```

## ☁️ Cloud Deployment

### AWS S3 + CloudFront

```bash
# Build de producción
npm run build

# Subir a S3
aws s3 sync dist/ s3://teleconsultas-frontend --delete

# Invalidar cache de CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**vercel.json**:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "https://api.teleconsultasips.com/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Netlify

**netlify.toml**:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://api.teleconsultasips.com/api/:splat"
  status = 200
  force = true

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "20"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### Google Cloud Platform (GCP)

```bash
# Build de producción
npm run build

# Deploy a Cloud Storage
gsutil -m rsync -r -d dist/ gs://teleconsultas-frontend

# Configurar Cloud CDN
gcloud compute backend-buckets create teleconsultas-frontend-bucket \
    --gcs-bucket-name=teleconsultas-frontend
```

## 🔍 Monitoring y Analytics

### Google Analytics

```javascript
// index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry (Error Tracking)

```bash
npm install @sentry/react
```

```javascript
// src/main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [
    new Sentry.BrowserTracing(),
    new Sentry.Replay()
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});
```

## 🔐 SSL/TLS Configuration

### Let's Encrypt (Certbot)

```bash
# Instalar Certbot
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx

# Obtener certificado
sudo certbot --nginx -d teleconsultasips.com -d www.teleconsultasips.com

# Auto-renovación
sudo certbot renew --dry-run
```

## 📊 Performance Optimization

### Lighthouse CI

```bash
# Instalar
npm install -g @lhci/cli

# Ejecutar
lhci autorun
```

**lighthouserc.json**:
```json
{
  "ci": {
    "collect": {
      "startServerCommand": "npm run preview",
      "url": ["http://localhost:4173"]
    },
    "assert": {
      "assertions": {
        "categories:performance": ["warn", {"minScore": 0.9}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:best-practices": ["warn", {"minScore": 0.9}],
        "categories:seo": ["warn", {"minScore": 0.9}]
      }
    }
  }
}
```

## 🔄 CI/CD Pipeline

### GitHub Actions

**.github/workflows/deploy.yml**:
```yaml
name: Deploy Frontend

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci --legacy-peer-deps
    
    - name: Run linter
      run: npm run lint
    
    - name: Build
      run: npm run build
      env:
        VITE_API_URL: ${{ secrets.VITE_API_URL }}
    
    - name: Build Docker image
      run: docker build -t teleconsultas-frontend:${{ github.sha }} .
    
    - name: Push to registry
      run: |
        echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
        docker push teleconsultas-frontend:${{ github.sha }}
    
    - name: Deploy to production
      run: |
        # Your deployment script here
```

## 🔒 Security Best Practices

1. **Nunca commitear archivos `.env`**
2. **Usar HTTPS en producción**
3. **Implementar CSP headers**
4. **Habilitar CORS correctamente**
5. **Sanitizar inputs del usuario**
6. **Implementar rate limiting**
7. **Mantener dependencias actualizadas**
8. **Usar secrets manager para credenciales**

## 📱 Progressive Web App (PWA)

### Service Worker

```javascript
// vite.config.js
import { VitePWA } from 'vite-plugin-pwa'

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Teleconsultas IPS',
        short_name: 'Teleconsultas',
        description: 'Sistema de gestión de teleconsultas médicas',
        theme_color: '#2196F3',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
}
```

## 🔧 Troubleshooting

### Problemas Comunes

**Build falla**:
```bash
# Limpiar cache
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

**Rutas no funcionan en producción**:
- Verificar configuración de Nginx para SPA
- Asegurar `try_files $uri $uri/ /index.html;`

**Variables de entorno no se cargan**:
- Verificar que empiecen con `VITE_`
- Rebuild después de cambiar `.env`

## 📈 Rollback Strategy

```bash
# Rollback a versión anterior
docker pull teleconsultas-frontend:previous-tag
docker stop teleconsultas-frontend
docker rm teleconsultas-frontend
docker run -d --name teleconsultas-frontend -p 80:80 teleconsultas-frontend:previous-tag
```

---

**Última actualización:** Noviembre 2025
