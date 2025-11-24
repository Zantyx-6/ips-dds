# 🏥 TELECONSULTAS IPS - Frontend

## 📋 Descripción

Sistema de gestión de teleconsultas médicas desarrollado con React, Vite y TailwindCSS. Proporciona una plataforma completa para la gestión de citas médicas, historias clínicas, pagos y comunicación entre pacientes, médicos especialistas y administradores.

## ✨ Características Principales

### 👤 Módulo de Pacientes
- ✅ Registro y autenticación de usuarios
- 📅 Gestión de citas médicas
- 🔍 Búsqueda de médicos especialistas
- 💳 Sistema de pagos integrado
- 📋 Historia clínica digital
- 📊 Diagnósticos previos
- 🔔 Notificaciones en tiempo real
- 📝 Encuestas de satisfacción

### 👨‍⚕️ Módulo de Especialistas
- 📅 Gestión de agenda médica
- 👥 Lista de pacientes
- 📋 Acceso a historias clínicas
- 💊 Prescripciones médicas
- 📊 Registro de diagnósticos
- 🎯 Gestión de consultas

### 🔧 Módulo de Administración
- 👥 Gestión de usuarios
- 👨‍⚕️ Gestión de especialistas
- 📊 Dashboard de analytics
- 📈 Reportes y estadísticas
- 🔍 Actividad reciente
- ⚙️ Configuración del sistema

## 🛠️ Tecnologías Utilizadas

- **React 18.3.1** - Librería principal
- **Vite 6.3.5** - Build tool y dev server
- **React Router DOM 6.28.0** - Enrutamiento
- **TailwindCSS 3.4.17** - Estilos
- **Axios 1.10.0** - Peticiones HTTP
- **Material-UI 7.2.0** - Componentes UI
- **Recharts 3.1.2** - Gráficos y visualizaciones
- **Day.js 1.11.13** - Manejo de fechas
- **jsPDF 3.0.1** - Generación de PDFs
- **GSAP 3.12.5** - Animaciones
- **Swiper 11.1.15** - Carruseles
- **Lucide React** - Iconos

## 📁 Estructura del Proyecto

```
Frontend/
├── src/
│   ├── components/
│   │   ├── admin/           # Componentes de administración
│   │   │   ├── DashboardAnalytics/
│   │   │   ├── user/
│   │   │   ├── specialist/
│   │   │   ├── service/
│   │   │   └── recentActivity/
│   │   ├── auth/            # Autenticación
│   │   ├── company/         # Médicos y servicios
│   │   │   ├── AssistanceConsultation/
│   │   │   ├── cancelAppointment/
│   │   │   ├── patientHome/
│   │   │   ├── paymentService/
│   │   │   └── recoverPassword/
│   │   ├── user/            # Componentes de paciente
│   │   │   └── desis/
│   │   │       ├── clinicalHistory/
│   │   │       └── doctorAppointment/
│   │   ├── specialist/      # Componentes de especialista
│   │   │   └── appointments/
│   │   ├── homepage/        # Página principal
│   │   │   ├── sections/
│   │   │   └── service/
│   │   ├── shared/          # Componentes compartidos
│   │   ├── layout/          # Layouts
│   │   ├── extrahome/       # Extras (FAQs)
│   │   └── routes/          # Configuración de rutas
│   ├── context/             # Context API
│   │   ├── AuthContext.tsx
│   │   └── UserDataContext.tsx
│   ├── services/            # Servicios API
│   ├── api/                 # Configuración Axios
│   ├── hooks/               # Custom hooks
│   ├── constants/           # Constantes
│   ├── assets/              # Recursos estáticos
│   └── App.jsx              # Componente principal
├── public/                  # Archivos públicos
├── Dockerfile              # Configuración Docker
├── nginx.conf              # Configuración Nginx
├── vite.config.js          # Configuración Vite
├── tailwind.config.js      # Configuración Tailwind
└── package.json            # Dependencias

```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 20+ 
- npm o yarn

### Instalación Local

```bash
# Clonar el repositorio
cd Frontend

# Instalar dependencias
npm install --legacy-peer-deps

# Configurar variables de entorno
# Crear archivo .env en la raíz del proyecto
VITE_API_URL=http://localhost:3000/api

# Iniciar servidor de desarrollo
npm run dev
```

### 🐳 Docker

```bash
# Construir imagen
docker build -t teleconsultas-frontend .

# Ejecutar contenedor
docker run -p 80:80 teleconsultas-frontend
```

## 📱 Rutas Principales

### Públicas
- `/` - Página principal
- `/Sins` - Inicio de sesión
- `/Sreg` - Registro
- `/PreRegistro` - Pre-registro
- `/RecuperarContraseña` - Recuperación de contraseña
- `/verify-email` - Verificación de email

### Pacientes
- `/pagusuario` - Perfil de paciente
- `/card` - Tarjetas
- `/calendar` - Calendario
- `/listopc` - Días programados
- `/IrCita/:appointmentId` - Asistir a cita
- `/perfilPaciente` - Perfil completo
- `/EdicionHistoriaC` - Historia clínica

### Búsqueda y Reserva
- `/buscarMedico` - Buscar médicos
- `/perfilDoctor` - Perfil de doctor
- `/calendarQuotes` - Calendario de citas
- `/pago` - Sistema de pagos
- `/DiagnosticoPrevio` - Diagnóstico previo
- `/AsistirAConsulta` - Consulta virtual
- `/CancelarCitaM` - Cancelar cita

### Especialistas
- `/especialista/citas` - Lista de citas
- `/especialista/cita/:appointmentId` - Detalle de cita

### Administración
- `/Tins` - Login admin
- `/pagadmin` - Dashboard admin
- `/userD` - Gestión de usuarios
- `/specialistD` - Gestión de especialistas
- `/analytics` - Analytics
- `/actividadReciente` - Actividad reciente

## 🎨 Temas y Estilos

El proyecto utiliza TailwindCSS con una configuración personalizada:

- **Fuente**: Raleway
- **Espaciado personalizado**: Valores adicionales desde 88 hasta 256
- **Responsive**: Mobile-first design
- **Color scheme**: Paleta médica profesional

## 🔐 Autenticación y Autorización

El sistema implementa:
- **JWT Token Authentication**
- **Context API** para gestión de estado
- **LocalStorage** para persistencia
- **Interceptores Axios** para tokens automáticos
- **Refresh token** automático

```javascript
// Uso del contexto de autenticación
import { useAuth } from '@/context/AuthContext';

const { token, login, logout } = useAuth();
```

## 📊 Gestión de Estado

### Context Providers
- **AuthContext**: Gestión de autenticación
- **UserDataContext**: Datos del usuario actual

## 🔌 Servicios API

```javascript
// Ejemplo de servicio
import axiosInstance from '@/api/axios';

export const appointmentService = {
  getAll: () => axiosInstance.get('/appointments'),
  getById: (id) => axiosInstance.get(`/appointments/${id}`),
  create: (data) => axiosInstance.post('/appointments', data),
  update: (id, data) => axiosInstance.put(`/appointments/${id}`, data),
  delete: (id) => axiosInstance.delete(`/appointments/${id}`)
};
```

## 📦 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo en puerto 5173

# Producción
npm run build        # Construye para producción
npm run preview      # Previsualiza build de producción

# Calidad de código
npm run lint         # Ejecuta ESLint
```

## 🏗️ Build para Producción

```bash
npm run build
```

Los archivos optimizados se generan en la carpeta `dist/`:
- HTML minificado
- CSS optimizado y purgado
- JavaScript con code splitting
- Assets optimizados

## 🔧 Configuración de Nginx

El proyecto incluye configuración de Nginx para producción:

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🚨 Manejo de Errores

- Página 404 personalizada
- Mensajes de error user-friendly
- Sistema de alertas con componentes personalizados
- Logging de errores

## 📱 Responsive Design

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1536px

## 🔍 SEO y Performance

- Meta tags optimizados
- Lazy loading de componentes
- Code splitting automático
- Images optimizadas
- PWA ready

## 👥 Roles de Usuario

1. **Paciente** (PATIENT)
   - Gestión de citas
   - Historia clínica
   - Pagos
   - Encuestas

2. **Especialista** (SPECIALIST)
   - Agenda médica
   - Consultas
   - Diagnósticos
   - Prescripciones

3. **Administrador** (ADMIN)
   - Gestión completa
   - Analytics
   - Configuración
   - Reportes

## 🧪 Testing

```bash
# Ejecutar tests (cuando estén configurados)
npm run test
```

## 📝 Contribución

1. Fork del proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📚 Documentación Completa

Este proyecto cuenta con documentación exhaustiva. Consulta los siguientes archivos según tus necesidades:

### 📖 Documentación Principal
- **[INDEX.md](./INDEX.md)** - Índice completo de toda la documentación
- **[EXECUTIVE-SUMMARY.md](./EXECUTIVE-SUMMARY.md)** - Resumen ejecutivo del proyecto
- **[README.md](./README.md)** - Este archivo (Guía general)

### 💻 Para Desarrolladores
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Guía completa de desarrollo, convenciones y patrones
- **[API.md](./API.md)** - Documentación de servicios API y endpoints
- **[SHARED-COMPONENTS.md](./SHARED-COMPONENTS.md)** - Biblioteca de componentes reutilizables
- **[COMMANDS-AND-TIPS.md](./COMMANDS-AND-TIPS.md)** - Comandos útiles y tips de desarrollo

### 🎨 Para Diseñadores
- **[UI-UX-GUIDELINES.md](./UI-UX-GUIDELINES.md)** - Sistema de diseño, componentes y guías UI/UX

### 🚀 Para DevOps
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Guía completa de deployment y CI/CD

### 📝 Información General
- **[CHANGELOG.md](./CHANGELOG.md)** - Historial de cambios y versiones
- **[.env.example](./.env.example)** - Ejemplo de variables de entorno

> 💡 **Tip**: Si eres nuevo en el proyecto, comienza leyendo [EXECUTIVE-SUMMARY.md](./EXECUTIVE-SUMMARY.md) para un overview rápido, luego consulta [INDEX.md](./INDEX.md) para navegar la documentación según tu rol.

## 📄 Licencia

Este proyecto es privado y confidencial.

## 👨‍💻 Equipo de Desarrollo

**Frontend Team** - Teleconsultas IPS

## 📞 Soporte

Para soporte técnico o consultas:
- Email: soporte@teleconsultasips.com
- Teléfono: +57 xxx xxx xxxx

---

Desarrollado con ❤️ por el equipo de Teleconsultas IPS
Última actualización: Noviembre 2025
