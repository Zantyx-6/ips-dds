# 📘 Guía de Desarrollo - Teleconsultas IPS Frontend

## 🎯 Convenciones de Código

### Nomenclatura

#### Componentes
```javascript
// PascalCase para componentes
const UserProfile = () => { ... }
const DoctorCard = () => { ... }
```

#### Archivos
- Componentes: `PascalCase.jsx` o `.tsx`
- Servicios: `camelCase.js`
- Utilidades: `camelCase.js`
- Estilos: `ComponentName.module.css`

#### Variables y Funciones
```javascript
// camelCase para variables y funciones
const userName = "John";
const fetchUserData = async () => { ... }
```

#### Constantes
```javascript
// UPPER_SNAKE_CASE para constantes
const API_BASE_URL = "https://api.example.com";
const MAX_RETRY_ATTEMPTS = 3;
```

### Estructura de Componentes

```jsx
// 1. Imports
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

// 2. Definición del componente
const ComponentName = ({ prop1, prop2 }) => {
  // 3. Hooks
  const navigate = useNavigate();
  const [state, setState] = useState(null);

  // 4. Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // 5. Event handlers
  const handleClick = () => {
    // Handler logic
  };

  // 6. Render helpers
  const renderContent = () => {
    return <div>Content</div>;
  };

  // 7. Return JSX
  return (
    <div className="component-container">
      {renderContent()}
    </div>
  );
};

// 8. PropTypes
ComponentName.propTypes = {
  prop1: PropTypes.string.isRequired,
  prop2: PropTypes.number,
};

// 9. Default props
ComponentName.defaultProps = {
  prop2: 0,
};

// 10. Export
export default ComponentName;
```

## 🔧 Configuración del Entorno de Desarrollo

### VS Code Extensions Recomendadas

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "dsznajder.es7-react-js-snippets",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "yoavbls.pretty-ts-errors"
  ]
}
```

### Configuración de ESLint

El proyecto ya tiene configurado ESLint. Para ejecutarlo:

```bash
npm run lint
```

## 📋 Patrones de Desarrollo

### Custom Hooks

```javascript
// hooks/useAuth.js
import { useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### Servicios API

```javascript
// services/userService.js
import axiosInstance from '@/api/axios';

export const userService = {
  // GET
  getProfile: async () => {
    const response = await axiosInstance.get('/users/profile');
    return response.data;
  },

  // POST
  updateProfile: async (data) => {
    const response = await axiosInstance.put('/users/profile', data);
    return response.data;
  },

  // DELETE
  deleteAccount: async () => {
    const response = await axiosInstance.delete('/users/profile');
    return response.data;
  }
};
```

### Manejo de Errores

```javascript
// utils/errorHandler.js
export const handleApiError = (error) => {
  if (error.response) {
    // Error de respuesta del servidor
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        return { message: data.message || 'Solicitud inválida' };
      case 401:
        return { message: 'No autorizado', redirect: '/login' };
      case 403:
        return { message: 'Acceso denegado' };
      case 404:
        return { message: 'Recurso no encontrado' };
      case 500:
        return { message: 'Error interno del servidor' };
      default:
        return { message: 'Error desconocido' };
    }
  } else if (error.request) {
    // Error de red
    return { message: 'Error de conexión' };
  } else {
    return { message: error.message };
  }
};
```

### Context Pattern

```javascript
// context/ThemeContext.jsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
```

## 🎨 Estilos con TailwindCSS

### Clases Comunes

```javascript
// Buttons
const buttonClasses = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
  success: 'bg-green-600 hover:bg-green-700 text-white',
};

// Cards
const cardClasses = 'bg-white rounded-lg shadow-md p-6';

// Inputs
const inputClasses = 'border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500';
```

### Componentes Reutilizables

```jsx
// components/shared/Button.jsx
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick,
  disabled,
  ...props 
}) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
  };

  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`
        ${variants[variant]} 
        ${sizes[size]} 
        rounded-md font-medium transition-colors
        disabled:opacity-50 disabled:cursor-not-allowed
      `}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
```

## 🔄 State Management

### Local State (useState)
Para estado de componente individual:

```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: ''
});
```

### Context API
Para estado compartido entre múltiples componentes:

```javascript
const { userData, setUserData } = useUserData();
```

### URL State (React Router)
Para estado que debe persistir en la URL:

```javascript
const [searchParams, setSearchParams] = useSearchParams();
const query = searchParams.get('q');
```

## 📡 Peticiones Asíncronas

### Patrón de Loading States

```javascript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await apiService.getData();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

if (loading) return <Spinner />;
if (error) return <Error message={error} />;
if (!data) return null;

return <Content data={data} />;
```

## 🛣️ Routing

### Rutas Protegidas

```javascript
// components/routes/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { token, userData } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userData?.role?.name !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

// Uso
<Route 
  path="/admin" 
  element={
    <ProtectedRoute requiredRole="ADMIN">
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>
```

## 🧪 Testing

### Estructura de Tests

```javascript
// ComponentName.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ComponentName from './ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(
      <BrowserRouter>
        <ComponentName />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<ComponentName onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## 🚀 Performance

### Lazy Loading

```javascript
import { lazy, Suspense } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <HeavyComponent />
    </Suspense>
  );
}
```

### Memoization

```javascript
import { useMemo, useCallback } from 'react';

// useMemo para valores calculados
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// useCallback para funciones
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

## 📱 Responsive Design

### Breakpoints de Tailwind

```javascript
// Mobile First
<div className="
  w-full          // Mobile (default)
  md:w-1/2        // Tablet (768px+)
  lg:w-1/3        // Desktop (1024px+)
  xl:w-1/4        // Large Desktop (1280px+)
">
  Content
</div>
```

## 🔐 Seguridad

### Validación de Inputs

```javascript
// utils/validation.js
export const validators = {
  email: (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  },
  
  phone: (value) => {
    const regex = /^\+?[\d\s-()]+$/;
    return regex.test(value) && value.length >= 10;
  },
  
  password: (value) => {
    return value.length >= 8 && 
           /[A-Z]/.test(value) && 
           /[a-z]/.test(value) && 
           /[0-9]/.test(value);
  }
};
```

### Sanitización

```javascript
// utils/sanitize.js
export const sanitizeInput = (input) => {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .substring(0, 255);
};
```

## 📊 Analytics

```javascript
// utils/analytics.js
export const trackEvent = (category, action, label) => {
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
};

// Uso
trackEvent('User', 'Login', 'Email');
```

## 🐛 Debugging

### React DevTools
- Instalar extensión React DevTools
- Inspeccionar componentes y props
- Verificar renders y performance

### Console Logging
```javascript
// Desarrollo
console.log('Debug:', data);

// Producción (evitar)
if (import.meta.env.DEV) {
  console.log('Debug:', data);
}
```

## 📚 Recursos Adicionales

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [React Router Docs](https://reactrouter.com)
- [Axios Docs](https://axios-http.com)

---

**Última actualización:** Noviembre 2025
