# 🎨 UI/UX Guidelines - Teleconsultas IPS

## 🎯 Principios de Diseño

### 1. Claridad y Simplicidad
- Interfaces limpias y sin distracciones
- Texto claro y conciso
- Jerarquía visual bien definida
- Espaciado consistente

### 2. Consistencia
- Usar componentes reutilizables
- Mantener patrones de diseño uniformes
- Colores y tipografías consistentes
- Comportamientos predecibles

### 3. Accesibilidad
- Contraste adecuado (WCAG 2.1 AA mínimo)
- Soporte para lectores de pantalla
- Navegación por teclado
- Textos alternativos en imágenes

### 4. Retroalimentación
- Estados de carga visibles
- Mensajes de error claros
- Confirmaciones de acciones
- Validación en tiempo real

### 5. Responsive Design
- Mobile first approach
- Diseño adaptable a todos los tamaños
- Touch-friendly en dispositivos móviles
- Contenido legible sin zoom

## 🎨 Sistema de Diseño

### Paleta de Colores

```javascript
// colors.js
export const colors = {
  // Primary Colors
  primary: {
    50: '#E3F2FD',
    100: '#BBDEFB',
    200: '#90CAF9',
    300: '#64B5F6',
    400: '#42A5F5',
    500: '#2196F3',  // Main
    600: '#1E88E5',
    700: '#1976D2',
    800: '#1565C0',
    900: '#0D47A1',
  },
  
  // Secondary Colors
  secondary: {
    50: '#F3E5F5',
    100: '#E1BEE7',
    200: '#CE93D8',
    300: '#BA68C8',
    400: '#AB47BC',
    500: '#9C27B0',  // Main
    600: '#8E24AA',
    700: '#7B1FA2',
    800: '#6A1B9A',
    900: '#4A148C',
  },
  
  // Neutral Colors
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  
  // Status Colors
  success: {
    light: '#81C784',
    main: '#4CAF50',
    dark: '#388E3C',
  },
  
  warning: {
    light: '#FFB74D',
    main: '#FF9800',
    dark: '#F57C00',
  },
  
  error: {
    light: '#E57373',
    main: '#F44336',
    dark: '#D32F2F',
  },
  
  info: {
    light: '#64B5F6',
    main: '#2196F3',
    dark: '#1976D2',
  },
  
  // Medical Specific
  medical: {
    blue: '#0077B6',
    lightBlue: '#90E0EF',
    teal: '#06D6A0',
    green: '#52B788',
    yellow: '#FFD60A',
  }
};
```

### Tipografía

```javascript
// typography.js
export const typography = {
  fontFamily: {
    primary: "'Raleway', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "'Roboto Mono', 'Courier New', monospace",
  },
  
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },
  
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },
};
```

### Espaciado

```javascript
// spacing.js
export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
};
```

### Sombras

```javascript
// shadows.js
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
};
```

### Border Radius

```javascript
// borderRadius.js
export const borderRadius = {
  none: '0',
  sm: '0.125rem',   // 2px
  base: '0.25rem',  // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px',
};
```

## 📐 Layout Patterns

### Grid System

```jsx
// 12 Column Grid
<div className="grid grid-cols-12 gap-4">
  <div className="col-span-12 md:col-span-6 lg:col-span-4">
    Content
  </div>
</div>

// Auto-fit Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

### Flexbox Patterns

```jsx
// Center Content
<div className="flex items-center justify-center min-h-screen">
  Content
</div>

// Header Layout
<header className="flex items-center justify-between p-4">
  <Logo />
  <Navigation />
  <UserMenu />
</header>

// Card Layout
<div className="flex flex-col h-full">
  <div className="flex-none">{/* Header */}</div>
  <div className="flex-1 overflow-auto">{/* Content */}</div>
  <div className="flex-none">{/* Footer */}</div>
</div>
```

## 🎯 Component Patterns

### Button Variants

```jsx
// Primary Button
<button className="
  bg-blue-600 hover:bg-blue-700 
  text-white font-medium
  px-6 py-2.5 rounded-lg
  transition-colors duration-200
  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
  disabled:opacity-50 disabled:cursor-not-allowed
">
  Agendar Cita
</button>

// Secondary Button
<button className="
  bg-white hover:bg-gray-50 
  text-gray-700 font-medium
  px-6 py-2.5 rounded-lg border border-gray-300
  transition-colors duration-200
  focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
">
  Cancelar
</button>

// Danger Button
<button className="
  bg-red-600 hover:bg-red-700 
  text-white font-medium
  px-6 py-2.5 rounded-lg
  transition-colors duration-200
">
  Eliminar
</button>

// Icon Button
<button className="
  p-2 rounded-full
  hover:bg-gray-100
  transition-colors duration-200
">
  <Icon />
</button>
```

### Input Fields

```jsx
// Text Input
<div className="space-y-1">
  <label className="block text-sm font-medium text-gray-700">
    Nombre Completo
  </label>
  <input
    type="text"
    className="
      w-full px-4 py-2.5 
      border border-gray-300 rounded-lg
      focus:ring-2 focus:ring-blue-500 focus:border-transparent
      placeholder-gray-400
      transition-colors duration-200
    "
    placeholder="Ingresa tu nombre"
  />
</div>

// Input with Error
<div className="space-y-1">
  <label className="block text-sm font-medium text-gray-700">
    Email
  </label>
  <input
    type="email"
    className="
      w-full px-4 py-2.5 
      border-2 border-red-500 rounded-lg
      focus:ring-2 focus:ring-red-500 focus:border-transparent
    "
  />
  <p className="text-sm text-red-600">Email inválido</p>
</div>

// Select
<select className="
  w-full px-4 py-2.5 
  border border-gray-300 rounded-lg
  focus:ring-2 focus:ring-blue-500 focus:border-transparent
  bg-white
">
  <option>Selecciona una opción</option>
</select>

// Textarea
<textarea
  className="
    w-full px-4 py-2.5 
    border border-gray-300 rounded-lg
    focus:ring-2 focus:ring-blue-500 focus:border-transparent
    min-h-[120px] resize-y
  "
  placeholder="Describe tus síntomas..."
/>
```

### Cards

```jsx
// Basic Card
<div className="bg-white rounded-xl shadow-md p-6">
  <h3 className="text-lg font-semibold mb-2">Título</h3>
  <p className="text-gray-600">Contenido</p>
</div>

// Interactive Card
<div className="
  bg-white rounded-xl shadow-md p-6
  hover:shadow-lg hover:-translate-y-1
  transition-all duration-200
  cursor-pointer
">
  Content
</div>

// Card with Header
<div className="bg-white rounded-xl shadow-md overflow-hidden">
  <div className="bg-blue-600 text-white p-4">
    <h3 className="text-lg font-semibold">Header</h3>
  </div>
  <div className="p-6">
    Content
  </div>
</div>
```

### Modals

```jsx
// Modal Overlay
<div className="fixed inset-0 z-50 overflow-y-auto">
  {/* Backdrop */}
  <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" />
  
  {/* Modal */}
  <div className="flex items-center justify-center min-h-screen p-4">
    <div className="
      relative bg-white rounded-xl shadow-xl
      max-w-md w-full p-6
      transform transition-all
    ">
      {/* Close Button */}
      <button className="absolute top-4 right-4">
        <X className="w-5 h-5" />
      </button>
      
      {/* Content */}
      <h2 className="text-xl font-bold mb-4">Título</h2>
      <p className="text-gray-600 mb-6">Contenido</p>
      
      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
          Cancelar
        </button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Confirmar
        </button>
      </div>
    </div>
  </div>
</div>
```

### Alerts/Notifications

```jsx
// Success Alert
<div className="
  bg-green-50 border-l-4 border-green-500
  p-4 rounded-lg
">
  <div className="flex">
    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
    <div>
      <h3 className="text-green-800 font-medium">Éxito</h3>
      <p className="text-green-700 text-sm">Operación completada correctamente</p>
    </div>
  </div>
</div>

// Error Alert
<div className="
  bg-red-50 border-l-4 border-red-500
  p-4 rounded-lg
">
  <div className="flex">
    <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
    <div>
      <h3 className="text-red-800 font-medium">Error</h3>
      <p className="text-red-700 text-sm">Ocurrió un error</p>
    </div>
  </div>
</div>

// Warning Alert
<div className="
  bg-yellow-50 border-l-4 border-yellow-500
  p-4 rounded-lg
">
  <div className="flex">
    <AlertTriangle className="w-5 h-5 text-yellow-500 mr-3" />
    <div>
      <h3 className="text-yellow-800 font-medium">Advertencia</h3>
      <p className="text-yellow-700 text-sm">Revisa la información</p>
    </div>
  </div>
</div>

// Info Alert
<div className="
  bg-blue-50 border-l-4 border-blue-500
  p-4 rounded-lg
">
  <div className="flex">
    <Info className="w-5 h-5 text-blue-500 mr-3" />
    <div>
      <h3 className="text-blue-800 font-medium">Información</h3>
      <p className="text-blue-700 text-sm">Datos importantes</p>
    </div>
  </div>
</div>
```

### Loading States

```jsx
// Spinner
<div className="flex items-center justify-center p-8">
  <div className="
    w-12 h-12 border-4 border-blue-200 border-t-blue-600
    rounded-full animate-spin
  " />
</div>

// Skeleton
<div className="animate-pulse space-y-4">
  <div className="h-4 bg-gray-200 rounded w-3/4" />
  <div className="h-4 bg-gray-200 rounded w-1/2" />
  <div className="h-4 bg-gray-200 rounded w-5/6" />
</div>

// Linear Progress
<div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
  <div className="h-full bg-blue-600 animate-pulse" style={{ width: '70%' }} />
</div>
```

## ♿ Accesibilidad

### ARIA Labels

```jsx
// Button with label
<button aria-label="Cerrar modal">
  <X />
</button>

// Input with description
<input
  aria-label="Buscar doctores"
  aria-describedby="search-description"
/>
<p id="search-description" className="sr-only">
  Busca doctores por nombre, especialidad o ubicación
</p>
```

### Keyboard Navigation

```jsx
// Trap focus in modal
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  onKeyDown={(e) => {
    if (e.key === 'Escape') closeModal();
  }}
>
  <h2 id="modal-title">Título</h2>
</div>
```

### Screen Reader Only Text

```jsx
<span className="sr-only">
  Texto solo para lectores de pantalla
</span>

/* CSS */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

## 📱 Responsive Patterns

```jsx
// Hide/Show by breakpoint
<div className="hidden md:block">Desktop Only</div>
<div className="block md:hidden">Mobile Only</div>

// Responsive Grid
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {items.map(item => <Card key={item.id} />)}
</div>

// Responsive Text
<h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
  Título Responsive
</h1>

// Responsive Padding
<div className="p-4 md:p-6 lg:p-8">
  Content with responsive padding
</div>
```

## 🎭 Animation Guidelines

```jsx
// Hover Transitions
<button className="
  transform transition-all duration-200
  hover:scale-105 hover:shadow-lg
">
  Hover Me
</button>

// Fade In
<div className="animate-fade-in">
  Content
</div>

/* CSS */
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-in;
}
```

---

**Última actualización:** Noviembre 2025
