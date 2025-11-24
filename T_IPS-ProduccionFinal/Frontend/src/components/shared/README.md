# 🎨 Biblioteca de Componentes UI - Teleconsultas IPS

Una colección completa y moderna de componentes React reutilizables diseñados específicamente para el sistema de teleconsultas médicas.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Instalación](#instalación)
- [Componentes Disponibles](#componentes-disponibles)
- [Guía de Uso](#guía-de-uso)
- [Ejemplos](#ejemplos)
- [Mejores Prácticas](#mejores-prácticas)
- [Accesibilidad](#accesibilidad)

## ✨ Características

- ✅ **11 Componentes Completos**: Button, Input, Card, Modal, Alert, Badge, Spinner, Skeleton, Toast, Pagination, Tabs
- ✅ **Totalmente Tipados**: PropTypes en todos los componentes
- ✅ **Accesibilidad (A11y)**: Cumple con estándares WCAG 2.1
- ✅ **Responsive Design**: Funciona en todos los tamaños de pantalla
- ✅ **TailwindCSS**: Estilizado con utilidades de Tailwind
- ✅ **Animaciones Suaves**: Transiciones CSS personalizadas
- ✅ **Dark Mode Ready**: Preparado para modo oscuro
- ✅ **Tree-Shakable**: Importa solo lo que necesitas

## 📦 Instalación

Los componentes ya están incluidos en el proyecto. Para usarlos:

```jsx
// Importación individual
import { Button, Card, Input } from '@/components/shared';

// Importación completa
import * as SharedComponents from '@/components/shared';
```

## 🧩 Componentes Disponibles

### 1. Button - Botón Versátil
Botón con múltiples variantes, tamaños y estados.

**Variantes**: `primary`, `secondary`, `outline`, `danger`, `success`, `ghost`, `dark`  
**Tamaños**: `xs`, `sm`, `md`, `lg`, `xl`

```jsx
<Button variant="primary" size="md" icon={<User />} loading>
  Guardar
</Button>
```

### 2. Input - Campo de Entrada
Input con label, validación, iconos y estados de error.

```jsx
<Input
  label="Correo Electrónico"
  type="email"
  placeholder="ejemplo@correo.com"
  icon={<Mail />}
  error="Email inválido"
  helperText="Ingrese un email válido"
/>
```

### 3. Card - Tarjeta de Contenido
Contenedor flexible con header, footer e imagen.

```jsx
<Card
  title="Información del Paciente"
  hoverable
  image="/avatar.jpg"
  headerAction={<Button variant="ghost" icon={<Heart />} />}
  footer={<Button fullWidth>Ver Detalles</Button>}
>
  <p>Contenido de la tarjeta</p>
</Card>
```

### 4. Modal - Ventana Modal
Diálogo modal con backdrop y teclado habilitado.

**Tamaños**: `sm`, `md`, `lg`, `xl`, `full`

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirmar Acción"
  size="md"
>
  <p>¿Está seguro de continuar?</p>
  <div className="flex gap-2">
    <Button onClick={handleConfirm}>Confirmar</Button>
    <Button variant="outline" onClick={() => setIsOpen(false)}>Cancelar</Button>
  </div>
</Modal>
```

### 5. Alert - Alerta Informativa
Alertas con 4 tipos y opción de cierre.

**Tipos**: `success`, `error`, `warning`, `info`

```jsx
<Alert type="success" onClose={handleClose}>
  ¡Operación completada exitosamente!
</Alert>
```

### 6. Badge - Etiqueta de Estado
Insignias con múltiples variantes y punto indicador.

**Variantes**: `default`, `primary`, `success`, `warning`, `danger`, `info`, `purple`, `pink`  
**Tamaños**: `sm`, `md`, `lg`

```jsx
<Badge variant="success" dot>
  Activo
</Badge>
```

### 7. Spinner - Indicador de Carga
Spinner animado con texto opcional.

**Tamaños**: `xs`, `sm`, `md`, `lg`, `xl`  
**Colores**: `primary`, `secondary`, `success`, `danger`, `white`

```jsx
<Spinner size="lg" text="Cargando..." />
<Spinner centered />
<Spinner fullScreen />
```

### 8. Skeleton - Cargador Placeholder
Skeletons especializados para diferentes layouts.

```jsx
<SkeletonCard />
<SkeletonProfile />
<SkeletonTable />
```

### 9. Toast - Notificación Temporal
Sistema de notificaciones con hook personalizado.

```jsx
import { useToast, ToastContainer } from '@/components/shared';

function MyComponent() {
  const { addToast } = useToast();

  const handleClick = () => {
    addToast('¡Acción completada!', 'success');
  };

  return (
    <>
      <ToastContainer />
      <Button onClick={handleClick}>Mostrar Toast</Button>
    </>
  );
}
```

### 10. Pagination - Paginación
Componente de paginación con ellipsis inteligente.

```jsx
<Pagination
  currentPage={currentPage}
  totalPages={50}
  onPageChange={setCurrentPage}
/>
```

### 11. Tabs - Pestañas de Navegación
Navegación por pestañas con iconos y badges.

```jsx
<Tabs
  tabs={[
    { label: 'Todos', badge: 24 },
    { label: 'Pendientes', badge: 5, icon: Bell },
    { label: 'Completados', icon: Check }
  ]}
  activeTab={activeTab}
  onChange={setActiveTab}
/>
```

## 📘 Guía de Uso

### Página de Demostración

Para ver todos los componentes en acción, visita:

```jsx
import ComponentShowcase from '@/components/shared/ComponentShowcase';

// En tu router
<Route path="/showcase" element={<ComponentShowcase />} />
```

### Importación Optimizada

```jsx
// ✅ Bueno - Importación nombrada (tree-shakeable)
import { Button, Input, Card } from '@/components/shared';

// ❌ Evitar - Importación por defecto de paths específicos
import Button from '@/components/shared/Button';
```

### Uso con Formularios

```jsx
import { useState } from 'react';
import { Input, Button, Alert } from '@/components/shared';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }
    // Procesar formulario
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={error}
        icon={<Mail />}
      />
      <Button type="submit" fullWidth>
        Iniciar Sesión
      </Button>
      {error && <Alert type="error">{error}</Alert>}
    </form>
  );
}
```

### Manejo de Estados de Carga

```jsx
import { useState } from 'react';
import { Button, Spinner, SkeletonCard } from '@/components/shared';

function DataComponent() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    const result = await api.getData();
    setData(result);
    setLoading(false);
  };

  if (loading) return <SkeletonCard count={3} />;
  
  return (
    <div>
      {data ? (
        <Card>{data.content}</Card>
      ) : (
        <Button onClick={fetchData} loading={loading}>
          Cargar Datos
        </Button>
      )}
    </div>
  );
}
```

## 💡 Ejemplos Comunes

### Tarjeta de Perfil de Paciente

```jsx
<Card
  image={patient.avatar}
  title={patient.name}
  hoverable
  headerAction={
    <Badge variant={patient.isActive ? 'success' : 'danger'} dot>
      {patient.isActive ? 'Activo' : 'Inactivo'}
    </Badge>
  }
  footer={
    <div className="flex gap-2">
      <Button variant="outline" fullWidth>Ver Historia</Button>
      <Button fullWidth>Agendar Cita</Button>
    </div>
  }
>
  <div className="space-y-2 text-sm">
    <p><strong>Email:</strong> {patient.email}</p>
    <p><strong>Teléfono:</strong> {patient.phone}</p>
    <p><strong>Última Consulta:</strong> {patient.lastVisit}</p>
  </div>
</Card>
```

### Modal de Confirmación

```jsx
function ConfirmDeleteModal({ isOpen, onClose, onConfirm, itemName }) {
  const [deleting, setDeleting] = useState(false);

  const handleConfirm = async () => {
    setDeleting(true);
    await onConfirm();
    setDeleting(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Eliminación">
      <Alert type="warning">
        Esta acción no se puede deshacer
      </Alert>
      <p className="my-4">
        ¿Está seguro de eliminar <strong>{itemName}</strong>?
      </p>
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onClose} disabled={deleting}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={handleConfirm} loading={deleting}>
          Eliminar
        </Button>
      </div>
    </Modal>
  );
}
```

### Lista Paginada de Citas

```jsx
function AppointmentsList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchAppointments(currentPage);
  }, [currentPage]);

  if (loading) {
    return <SkeletonTable />;
  }

  return (
    <div>
      <div className="space-y-4">
        {appointments.map(apt => (
          <Card key={apt.id} hoverable>
            <div className="flex justify-between items-center">
              <div>
                <h3>{apt.patientName}</h3>
                <p className="text-sm text-gray-600">{apt.date}</p>
              </div>
              <Badge variant={apt.status === 'confirmed' ? 'success' : 'warning'}>
                {apt.statusLabel}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6">
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(appointments.length / itemsPerPage)}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
```

### Sistema de Notificaciones

```jsx
import { useToast, ToastContainer } from '@/components/shared';

function AppointmentActions() {
  const { addToast } = useToast();

  const confirmAppointment = async (id) => {
    try {
      await api.confirmAppointment(id);
      addToast('Cita confirmada exitosamente', 'success');
    } catch (error) {
      addToast('Error al confirmar la cita', 'error');
    }
  };

  const cancelAppointment = async (id) => {
    try {
      await api.cancelAppointment(id);
      addToast('Cita cancelada', 'info');
    } catch (error) {
      addToast('No se pudo cancelar la cita', 'error');
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="flex gap-2">
        <Button onClick={() => confirmAppointment(123)}>
          Confirmar
        </Button>
        <Button variant="danger" onClick={() => cancelAppointment(123)}>
          Cancelar
        </Button>
      </div>
    </>
  );
}
```

## 🎯 Mejores Prácticas

### 1. Consistencia Visual
Usa siempre los componentes de la biblioteca en lugar de crear versiones personalizadas para mantener consistencia.

```jsx
// ✅ Bueno
<Button variant="primary">Guardar</Button>

// ❌ Evitar
<button className="bg-blue-500 text-white px-4 py-2 rounded">Guardar</button>
```

### 2. Manejo de Estados
Combina componentes para representar diferentes estados de la UI.

```jsx
function DataView({ loading, error, data }) {
  if (loading) return <Spinner centered />;
  if (error) return <Alert type="error">{error}</Alert>;
  if (!data) return <Alert type="info">No hay datos disponibles</Alert>;
  return <Card>{data}</Card>;
}
```

### 3. Composición de Componentes
Crea componentes más complejos combinando los básicos.

```jsx
function UserProfileCard({ user, onEdit, onDelete }) {
  return (
    <Card
      title={user.name}
      headerAction={
        <Badge variant={user.online ? 'success' : 'default'} dot>
          {user.online ? 'En línea' : 'Desconectado'}
        </Badge>
      }
      footer={
        <div className="flex gap-2">
          <Button variant="outline" icon={<Edit />} onClick={onEdit} fullWidth>
            Editar
          </Button>
          <Button variant="danger" icon={<Trash />} onClick={onDelete} fullWidth>
            Eliminar
          </Button>
        </div>
      }
    >
      <div className="space-y-2">
        <Input label="Email" value={user.email} disabled />
        <Input label="Rol" value={user.role} disabled />
      </div>
    </Card>
  );
}
```

### 4. Feedback del Usuario
Siempre proporciona feedback visual para acciones del usuario.

```jsx
async function handleSave() {
  const { addToast } = useToast();
  
  try {
    setLoading(true);
    await api.save(data);
    addToast('Guardado exitosamente', 'success');
  } catch (error) {
    addToast('Error al guardar', 'error');
  } finally {
    setLoading(false);
  }
}
```

## ♿ Accesibilidad

Todos los componentes siguen las mejores prácticas de accesibilidad:

### Navegación por Teclado
- **Tab**: Navegar entre elementos interactivos
- **Enter/Space**: Activar botones
- **Escape**: Cerrar modales y menús
- **Arrow Keys**: Navegar en tabs y paginación

### Lectores de Pantalla
- Etiquetas ARIA apropiadas
- Roles semánticos correctos
- Mensajes de estado anunciados
- Descripciones accesibles

### Contraste de Color
- Cumple con WCAG 2.1 AA
- Ratio de contraste mínimo 4.5:1
- Estados de focus visibles

### Movimiento Reducido
- Respeta `prefers-reduced-motion`
- Animaciones deshabilitables
- Transiciones opcionales

## 🚀 Rendimiento

### Optimizaciones Incluidas
- **Lazy Loading**: Importación dinámica disponible
- **Tree Shaking**: Solo importa lo que usas
- **Memoización**: Componentes optimizados con React.memo donde es necesario
- **CSS Puro**: Sin dependencias de CSS-in-JS pesadas

### Tips de Rendimiento

```jsx
// Lazy loading de ComponentShowcase
const ComponentShowcase = React.lazy(() => 
  import('@/components/shared/ComponentShowcase')
);

// Uso con Suspense
<Suspense fallback={<Spinner fullScreen />}>
  <ComponentShowcase />
</Suspense>
```

## 📱 Responsive Design

Todos los componentes son responsive por defecto:

```jsx
// Los componentes se adaptan automáticamente
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</div>
```

## 🎨 Personalización

### Colores Personalizados
Extiende los colores en `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          // ... más tonos
          900: '#1e3a8a',
        }
      }
    }
  }
}
```

### Animaciones Personalizadas
Agrega nuevas animaciones en `index.css`:

```css
@keyframes custom-animation {
  from { /* ... */ }
  to { /* ... */ }
}

.animate-custom {
  animation: custom-animation 0.3s ease-in-out;
}
```

## 📚 Recursos Adicionales

- **Documentación de TailwindCSS**: https://tailwindcss.com/docs
- **React Docs**: https://react.dev
- **Lucide Icons**: https://lucide.dev
- **WCAG Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/

## 🤝 Contribuir

Para agregar nuevos componentes o mejorar los existentes:

1. Sigue la estructura existente
2. Incluye PropTypes completos
3. Agrega ejemplos en ComponentShowcase
4. Mantén accesibilidad y responsive design
5. Documenta en este README

## 📄 Licencia

Uso interno para Teleconsultas IPS.

---

**¿Necesitas ayuda?** Consulta la página de demostración en `/showcase` o revisa los ejemplos en este documento.
