# 📡 API Documentation - Teleconsultas IPS Frontend

## 🔧 Configuración Base

### Axios Instance

```javascript
// src/api/axios.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const instance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para manejo de errores
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default instance;
```

## 📋 Servicios API

### Authentication Service

```javascript
// services/authService.js
import axiosInstance from '@/api/axios';

export const authService = {
  // Login
  login: async (credentials) => {
    const response = await axiosInstance.post('/auth/login', credentials);
    return response.data;
  },

  // Register
  register: async (userData) => {
    const response = await axiosInstance.post('/auth/register', userData);
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await axiosInstance.post('/auth/logout');
    return response.data;
  },

  // Verify Email
  verifyEmail: async (token) => {
    const response = await axiosInstance.post('/auth/verify-email', { token });
    return response.data;
  },

  // Request Password Reset
  requestPasswordReset: async (email) => {
    const response = await axiosInstance.post('/auth/forgot-password', { email });
    return response.data;
  },

  // Reset Password
  resetPassword: async (token, newPassword) => {
    const response = await axiosInstance.post('/auth/reset-password', {
      token,
      newPassword
    });
    return response.data;
  }
};
```

### User Service

```javascript
// services/userService.js
import axiosInstance from '@/api/axios';

export const userService = {
  // Get current user profile
  getProfile: async () => {
    const response = await axiosInstance.get('/users/profile');
    return response.data;
  },

  // Update profile
  updateProfile: async (data) => {
    const response = await axiosInstance.put('/users/profile', data);
    return response.data;
  },

  // Upload profile image
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await axiosInstance.post('/users/profile/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data;
  }
};
```

### Appointment Service

```javascript
// services/appointmentService.js
import axiosInstance from '@/api/axios';

export const appointmentService = {
  // Get all appointments
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await axiosInstance.get(`/appointments?${params}`);
    return response.data;
  },

  // Get appointment by ID
  getById: async (id) => {
    const response = await axiosInstance.get(`/appointments/${id}`);
    return response.data;
  },

  // Create appointment
  create: async (appointmentData) => {
    const response = await axiosInstance.post('/appointments', appointmentData);
    return response.data;
  },

  // Update appointment
  update: async (id, data) => {
    const response = await axiosInstance.put(`/appointments/${id}`, data);
    return response.data;
  },

  // Cancel appointment
  cancel: async (id, reason) => {
    const response = await axiosInstance.post(`/appointments/${id}/cancel`, { reason });
    return response.data;
  },

  // Confirm appointment
  confirm: async (id) => {
    const response = await axiosInstance.post(`/appointments/${id}/confirm`);
    return response.data;
  },

  // Get available slots
  getAvailableSlots: async (specialistId, date) => {
    const response = await axiosInstance.get(
      `/appointments/available-slots?specialistId=${specialistId}&date=${date}`
    );
    return response.data;
  }
};
```

### Specialist Service

```javascript
// services/specialistService.js
import axiosInstance from '@/api/axios';

export const specialistService = {
  // Get all specialists
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await axiosInstance.get(`/specialists?${params}`);
    return response.data;
  },

  // Get specialist by ID
  getById: async (id) => {
    const response = await axiosInstance.get(`/specialists/${id}`);
    return response.data;
  },

  // Search specialists
  search: async (query) => {
    const response = await axiosInstance.get(`/specialists/search?q=${query}`);
    return response.data;
  },

  // Get specialist schedule
  getSchedule: async (id, date) => {
    const response = await axiosInstance.get(
      `/specialists/${id}/schedule?date=${date}`
    );
    return response.data;
  },

  // Update schedule
  updateSchedule: async (id, scheduleData) => {
    const response = await axiosInstance.put(
      `/specialists/${id}/schedule`,
      scheduleData
    );
    return response.data;
  },

  // Get specialties
  getSpecialties: async () => {
    const response = await axiosInstance.get('/specialists/specialties');
    return response.data;
  }
};
```

### Medical History Service

```javascript
// services/medicalHistoryService.js
import axiosInstance from '@/api/axios';

export const medicalHistoryService = {
  // Get patient medical history
  getByPatientId: async (patientId) => {
    const response = await axiosInstance.get(`/medical-history/patient/${patientId}`);
    return response.data;
  },

  // Get current user's medical history
  getMine: async () => {
    const response = await axiosInstance.get('/medical-history/mine');
    return response.data;
  },

  // Add medical record
  addRecord: async (data) => {
    const response = await axiosInstance.post('/medical-history/records', data);
    return response.data;
  },

  // Update medical record
  updateRecord: async (recordId, data) => {
    const response = await axiosInstance.put(`/medical-history/records/${recordId}`, data);
    return response.data;
  },

  // Add diagnosis
  addDiagnosis: async (data) => {
    const response = await axiosInstance.post('/medical-history/diagnoses', data);
    return response.data;
  },

  // Add prescription
  addPrescription: async (data) => {
    const response = await axiosInstance.post('/medical-history/prescriptions', data);
    return response.data;
  },

  // Upload medical file
  uploadFile: async (file, type) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    const response = await axiosInstance.post('/medical-history/files', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};
```

### Payment Service

```javascript
// services/paymentService.js
import axiosInstance from '@/api/axios';

export const paymentService = {
  // Create payment intent
  createIntent: async (appointmentId, amount) => {
    const response = await axiosInstance.post('/payments/intent', {
      appointmentId,
      amount
    });
    return response.data;
  },

  // Confirm payment
  confirmPayment: async (paymentId, paymentMethod) => {
    const response = await axiosInstance.post(`/payments/${paymentId}/confirm`, {
      paymentMethod
    });
    return response.data;
  },

  // Get payment history
  getHistory: async () => {
    const response = await axiosInstance.get('/payments/history');
    return response.data;
  },

  // Get payment by ID
  getById: async (id) => {
    const response = await axiosInstance.get(`/payments/${id}`);
    return response.data;
  }
};
```

### Admin Service

```javascript
// services/adminService.js
import axiosInstance from '@/api/axios';

export const adminService = {
  // Dashboard stats
  getStats: async () => {
    const response = await axiosInstance.get('/admin/stats');
    return response.data;
  },

  // Get all users
  getUsers: async (page = 1, limit = 10, filters = {}) => {
    const params = new URLSearchParams({ page, limit, ...filters });
    const response = await axiosInstance.get(`/admin/users?${params}`);
    return response.data;
  },

  // Update user
  updateUser: async (userId, data) => {
    const response = await axiosInstance.put(`/admin/users/${userId}`, data);
    return response.data;
  },

  // Delete user
  deleteUser: async (userId) => {
    const response = await axiosInstance.delete(`/admin/users/${userId}`);
    return response.data;
  },

  // Get analytics
  getAnalytics: async (startDate, endDate) => {
    const response = await axiosInstance.get('/admin/analytics', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // Get recent activity
  getRecentActivity: async (limit = 20) => {
    const response = await axiosInstance.get(`/admin/activity?limit=${limit}`);
    return response.data;
  },

  // Manage specialist requests
  getSpecialistRequests: async () => {
    const response = await axiosInstance.get('/admin/specialist-requests');
    return response.data;
  },

  approveSpecialistRequest: async (requestId) => {
    const response = await axiosInstance.post(`/admin/specialist-requests/${requestId}/approve`);
    return response.data;
  },

  rejectSpecialistRequest: async (requestId, reason) => {
    const response = await axiosInstance.post(`/admin/specialist-requests/${requestId}/reject`, {
      reason
    });
    return response.data;
  }
};
```

### Survey Service

```javascript
// services/surveyService.js
import axiosInstance from '@/api/axios';

export const surveyService = {
  // Get surveys
  getAll: async () => {
    const response = await axiosInstance.get('/surveys');
    return response.data;
  },

  // Get survey by ID
  getById: async (id) => {
    const response = await axiosInstance.get(`/surveys/${id}`);
    return response.data;
  },

  // Submit survey response
  submitResponse: async (surveyId, responses) => {
    const response = await axiosInstance.post(`/surveys/${surveyId}/responses`, {
      responses
    });
    return response.data;
  },

  // Get survey results
  getResults: async (surveyId) => {
    const response = await axiosInstance.get(`/surveys/${surveyId}/results`);
    return response.data;
  }
};
```

### Notification Service

```javascript
// services/notificationService.js
import axiosInstance from '@/api/axios';

export const notificationService = {
  // Get all notifications
  getAll: async () => {
    const response = await axiosInstance.get('/notifications');
    return response.data;
  },

  // Mark as read
  markAsRead: async (notificationId) => {
    const response = await axiosInstance.put(`/notifications/${notificationId}/read`);
    return response.data;
  },

  // Mark all as read
  markAllAsRead: async () => {
    const response = await axiosInstance.put('/notifications/read-all');
    return response.data;
  },

  // Delete notification
  delete: async (notificationId) => {
    const response = await axiosInstance.delete(`/notifications/${notificationId}`);
    return response.data;
  },

  // Get unread count
  getUnreadCount: async () => {
    const response = await axiosInstance.get('/notifications/unread-count');
    return response.data;
  }
};
```

## 🔄 Manejo de Errores Centralizado

```javascript
// utils/apiErrorHandler.js
export const handleApiError = (error) => {
  console.error('API Error:', error);

  if (error.response) {
    // Error de respuesta del servidor
    const { status, data } = error.response;
    
    const errorMessages = {
      400: data?.message || 'Solicitud inválida',
      401: 'No autorizado. Por favor, inicia sesión nuevamente',
      403: 'No tienes permisos para realizar esta acción',
      404: 'Recurso no encontrado',
      409: data?.message || 'Conflicto con el estado actual',
      422: data?.message || 'Datos de entrada inválidos',
      429: 'Demasiadas solicitudes. Por favor, intenta más tarde',
      500: 'Error interno del servidor',
      502: 'Servicio no disponible',
      503: 'Servicio temporalmente no disponible',
    };

    return {
      status,
      message: errorMessages[status] || 'Error desconocido',
      data: data
    };
  } else if (error.request) {
    // Error de red
    return {
      status: 0,
      message: 'Error de conexión. Verifica tu conexión a internet',
      data: null
    };
  } else {
    // Error de configuración
    return {
      status: -1,
      message: error.message || 'Error al procesar la solicitud',
      data: null
    };
  }
};

// Uso en componentes
try {
  const data = await appointmentService.create(appointmentData);
  // Manejar éxito
} catch (error) {
  const errorInfo = handleApiError(error);
  showErrorNotification(errorInfo.message);
}
```

## 📊 Tipos de Respuesta

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operación exitosa"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Descripción del error",
    "details": { ... }
  }
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

## 🔐 Autenticación

### Headers Requeridos

```javascript
// Con token JWT
{
  "Authorization": "Bearer <token>",
  "Content-Type": "application/json"
}

// Con archivos
{
  "Authorization": "Bearer <token>",
  "Content-Type": "multipart/form-data"
}
```

## ⚡ Best Practices

1. **Usar interceptores** para manejo centralizado de tokens
2. **Implementar retry logic** para errores de red
3. **Cachear respuestas** cuando sea apropiado
4. **Usar AbortController** para cancelar peticiones
5. **Implementar timeouts** apropiados
6. **Manejar estados de carga** adecuadamente
7. **Validar datos** antes de enviar
8. **Sanitizar inputs** del usuario

---

**Última actualización:** Noviembre 2025
