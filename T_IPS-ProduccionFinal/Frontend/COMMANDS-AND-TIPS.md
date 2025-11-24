# 💡 Comandos Útiles y Tips - Teleconsultas IPS

## 🚀 Comandos de Desarrollo

### Instalación y Setup

```bash
# Instalación inicial
npm install --legacy-peer-deps

# Instalación limpia (si hay problemas)
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# Verificar versión de Node
node --version  # Debería ser 20+

# Verificar instalación de dependencias
npm list --depth=0
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
# Abre en: http://localhost:5173

# Iniciar en puerto específico
npm run dev -- --port 3000

# Iniciar con host específico
npm run dev -- --host 0.0.0.0

# Limpiar cache de Vite
rm -rf node_modules/.vite
```

### Build y Preview

```bash
# Build de producción
npm run build

# Preview del build
npm run preview

# Build con análisis de bundle
npm run build -- --mode analyze
```

### Linting y Formato

```bash
# Ejecutar ESLint
npm run lint

# Fix automático de problemas
npm run lint -- --fix

# Verificar formato (si tienes Prettier)
npx prettier --check "src/**/*.{js,jsx,ts,tsx}"

# Formatear código
npx prettier --write "src/**/*.{js,jsx,ts,tsx}"
```

## 🐳 Comandos Docker

### Básicos

```bash
# Build de imagen
docker build -t teleconsultas-frontend:latest .

# Ejecutar contenedor
docker run -d -p 80:80 --name teleconsultas-frontend teleconsultas-frontend:latest

# Ver logs
docker logs teleconsultas-frontend

# Seguir logs en tiempo real
docker logs -f teleconsultas-frontend

# Detener contenedor
docker stop teleconsultas-frontend

# Eliminar contenedor
docker rm teleconsultas-frontend

# Eliminar imagen
docker rmi teleconsultas-frontend:latest

# Entrar al contenedor
docker exec -it teleconsultas-frontend sh
```

### Docker Compose

```bash
# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reconstruir y reiniciar
docker-compose up -d --build

# Ver estado de servicios
docker-compose ps
```

### Limpieza Docker

```bash
# Limpiar contenedores detenidos
docker container prune

# Limpiar imágenes sin usar
docker image prune

# Limpiar todo (cuidado!)
docker system prune -a

# Limpiar volúmenes
docker volume prune
```

## 📦 Gestión de Dependencias

### NPM

```bash
# Instalar nueva dependencia
npm install <package-name>

# Instalar como dev dependency
npm install -D <package-name>

# Desinstalar paquete
npm uninstall <package-name>

# Actualizar paquete específico
npm update <package-name>

# Actualizar todos los paquetes
npm update

# Ver paquetes desactualizados
npm outdated

# Auditar seguridad
npm audit

# Fix vulnerabilidades
npm audit fix

# Fix vulnerabilidades (force)
npm audit fix --force

# Limpiar cache de npm
npm cache clean --force
```

## 🔍 Debugging

### React DevTools

```bash
# Instalar React DevTools (Chrome)
# https://chrome.google.com/webstore/detail/react-developer-tools/

# Verificar en navegador
# Abrir DevTools > Components / Profiler tabs
```

### Logs y Debugging

```javascript
// Console log condicional (solo en desarrollo)
if (import.meta.env.DEV) {
  console.log('Debug:', data);
}

// Console con estilo
console.log('%c Custom Log', 'color: blue; font-size: 16px');

// Console table para arrays/objetos
console.table(users);

// Medir performance
console.time('operation');
// ... código ...
console.timeEnd('operation');

// Stack trace
console.trace();
```

### Network Debugging

```bash
# Ver peticiones en navegador
# DevTools > Network tab

# Filtrar por tipo
# XHR para ver llamadas API

# Ver headers de request/response
# Click en petición > Headers tab

# Ver body de request/response
# Click en petición > Payload / Preview tabs
```

## 🧪 Testing (cuando se configure)

```bash
# Ejecutar tests
npm test

# Tests en modo watch
npm test -- --watch

# Coverage
npm test -- --coverage

# Tests específicos
npm test -- ComponentName

# Tests con UI
npm test -- --ui
```

## 📱 Herramientas de Desarrollo

### Responsive Testing

```bash
# Chrome DevTools
# F12 > Toggle device toolbar (Ctrl+Shift+M)

# Probar en diferentes dispositivos
# DevTools > Responsive dropdown

# Ver media queries
# DevTools > ... > More tools > Media queries
```

### Performance Analysis

```bash
# Lighthouse (Chrome DevTools)
# F12 > Lighthouse tab > Generate report

# Analizar bundle size
npm run build
npx vite-bundle-visualizer

# Analizar renders (React DevTools)
# Profiler tab > Record > Realizar acciones > Stop
```

## 🔧 Solución de Problemas Comunes

### Error: "Cannot find module"

```bash
# Limpiar e reinstalar
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Error: "Port already in use"

```bash
# Windows (PowerShell)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5173 | xargs kill -9

# O usar otro puerto
npm run dev -- --port 3000
```

### Error: "Out of memory"

```bash
# Aumentar memoria de Node
export NODE_OPTIONS="--max-old-space-size=4096"

# Windows (PowerShell)
$env:NODE_OPTIONS="--max-old-space-size=4096"
```

### Hot Reload no funciona

```bash
# Vite config
# vite.config.js
server: {
  watch: {
    usePolling: true
  }
}
```

### Build muy lento

```bash
# Limpiar cache
rm -rf node_modules/.vite

# Excluir node_modules del antivirus
# Agregar carpeta a exclusiones
```

## 🎯 Tips de Productividad

### VS Code Shortcuts

```
Ctrl + P          - Quick file open
Ctrl + Shift + P  - Command palette
Ctrl + B          - Toggle sidebar
Ctrl + `          - Toggle terminal
Ctrl + /          - Toggle comment
Alt + Up/Down     - Move line
Alt + Shift + Up/Down - Copy line
Ctrl + D          - Select next occurrence
F2                - Rename symbol
Ctrl + Space      - Trigger autocomplete
```

### VS Code Extensions Recomendadas

```bash
# Instalar todas de una vez
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension formulahendry.auto-rename-tag
code --install-extension christian-kohler.path-intellisense
```

### React Snippets

```javascript
// rafce - React Arrow Function Component Export
const ComponentName = () => {
  return <div>ComponentName</div>
}
export default ComponentName

// useState
const [state, setState] = useState(initialValue)

// useEffect
useEffect(() => {
  // effect
  return () => {
    // cleanup
  }
}, [])

// Custom hook template
const useCustomHook = () => {
  const [state, setState] = useState(null)
  
  useEffect(() => {
    // logic
  }, [])
  
  return { state, setState }
}
```

## 🔐 Variables de Entorno

### Crear archivos de entorno

```bash
# .env.development
VITE_API_URL=http://localhost:3000/api
VITE_ENV=development

# .env.production
VITE_API_URL=https://api.teleconsultasips.com/api
VITE_ENV=production

# .env.test
VITE_API_URL=http://localhost:3000/api
VITE_ENV=test
```

### Usar variables

```javascript
// En código
const apiUrl = import.meta.env.VITE_API_URL;
const isDev = import.meta.env.DEV;
const isProd = import.meta.env.PROD;

// Verificar que existe
if (!import.meta.env.VITE_API_URL) {
  throw new Error('VITE_API_URL is not defined');
}
```

## 📊 Comandos Git Útiles

```bash
# Ver estado
git status

# Agregar archivos
git add .

# Commit
git commit -m "feat: descripción del cambio"

# Push
git push origin main

# Pull con rebase
git pull --rebase origin main

# Ver historial
git log --oneline --graph

# Crear rama
git checkout -b feature/nueva-funcionalidad

# Cambiar de rama
git checkout main

# Merge rama
git merge feature/nueva-funcionalidad

# Deshacer último commit (mantener cambios)
git reset --soft HEAD~1

# Deshacer cambios en archivo
git checkout -- archivo.js

# Ver diferencias
git diff

# Stash cambios
git stash
git stash pop
```

## 🌐 Comandos Nginx

```bash
# Verificar configuración
nginx -t

# Recargar configuración
nginx -s reload

# Detener Nginx
nginx -s stop

# Ver logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

## 📈 Monitoring

### Ver uso de recursos

```bash
# Docker stats
docker stats teleconsultas-frontend

# Ver procesos
top
htop

# Ver uso de disco
df -h

# Ver tamaño de carpeta
du -sh dist/
```

## 🎨 Tailwind Útil

```bash
# Generar archivo de configuración
npx tailwindcss init

# Compilar CSS (si no usas build tools)
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch

# Purgar CSS no usado (automático en build)
# Configurado en tailwind.config.js
```

## 🚀 Comandos de Deployment

```bash
# Build optimizado
npm run build

# Verificar tamaño del bundle
ls -lh dist/

# Test del preview local
npm run preview

# Deploy a Vercel
vercel --prod

# Deploy a Netlify
netlify deploy --prod

# Deploy a AWS S3
aws s3 sync dist/ s3://bucket-name --delete
```

---

**💡 Tip**: Guarda este archivo en tus favoritos para referencia rápida durante el desarrollo.

**Última actualización:** Noviembre 2025
