import React, { useState } from 'react';
import Button from './Button';
import Input from './Input';
import Card from './Card';
import Modal from './Modal';
import Alert from './Alert';
import Badge from './Badge';
import Spinner from './Spinner';
import { SkeletonCard, SkeletonProfile, SkeletonTable } from './Skeleton';
import Pagination from './Pagination';
import Tabs from './Tabs';
import { useToast, ToastContainer } from './Toast';
import { User, Mail, Search, Heart, Bell, Calendar, Check, X } from 'lucide-react';

/**
 * ComponentShowcase - Página de demostración de todos los componentes compartidos
 * 
 * Esta página muestra todos los componentes visuales reutilizables con diferentes
 * variantes y ejemplos de uso para referencia de los desarrolladores.
 */
const ComponentShowcase = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const { addToast } = useToast();

  const tabs = [
    { label: 'Componentes Básicos', icon: User },
    { label: 'Formularios', icon: Mail },
    { label: 'Navegación', icon: Calendar }
  ];

  const handleToastDemo = (type) => {
    const messages = {
      success: '¡Operación exitosa!',
      error: 'Ocurrió un error',
      warning: 'Advertencia importante',
      info: 'Información útil'
    };
    addToast(messages[type], type);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <ToastContainer />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Biblioteca de Componentes UI
          </h1>
          <p className="text-lg text-gray-600">
            Componentes reutilizables para Teleconsultas IPS
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <Tabs 
            tabs={tabs} 
            activeTab={activeTab} 
            onChange={setActiveTab}
          />
        </div>

        {/* Tab Content: Componentes Básicos */}
        {activeTab === 0 && (
          <div className="space-y-12">
            {/* Buttons */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Botones</h2>
              
              <Card title="Variantes de Botones" className="mb-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="success">Success</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="dark">Dark</Button>
                  </div>
                </div>
              </Card>

              <Card title="Tamaños y Estados" className="mb-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="xs">Extra Small</Button>
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                    <Button size="xl">Extra Large</Button>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    <Button icon={<User size={16} />}>Con Icono</Button>
                    <Button loading>Cargando...</Button>
                    <Button disabled>Deshabilitado</Button>
                    <Button fullWidth>Ancho Completo</Button>
                  </div>
                </div>
              </Card>
            </section>

            {/* Cards */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cards</h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card 
                  title="Card Básico"
                  footer={<Button size="sm" fullWidth>Acción</Button>}
                >
                  <p className="text-gray-600">
                    Contenido del card con footer personalizado.
                  </p>
                </Card>

                <Card 
                  hoverable
                  image="https://via.placeholder.com/400x200"
                  title="Card con Imagen"
                >
                  <p className="text-gray-600">
                    Card con efecto hover e imagen superior.
                  </p>
                </Card>

                <Card 
                  title="Con Acciones"
                  headerAction={
                    <Button variant="ghost" size="sm" icon={<Heart size={16} />} />
                  }
                >
                  <p className="text-gray-600">
                    Card con acción en el header.
                  </p>
                </Card>
              </div>
            </section>

            {/* Badges */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Badges</h2>
              
              <Card>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3 items-center">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="primary">Primary</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="danger">Danger</Badge>
                    <Badge variant="info">Info</Badge>
                    <Badge variant="purple">Purple</Badge>
                    <Badge variant="pink">Pink</Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 items-center">
                    <Badge size="sm">Small</Badge>
                    <Badge size="md">Medium</Badge>
                    <Badge size="lg">Large</Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 items-center">
                    <Badge dot>Con Punto</Badge>
                    <Badge variant="success" dot>En Línea</Badge>
                    <Badge variant="danger" dot>Urgente</Badge>
                  </div>
                </div>
              </Card>
            </section>

            {/* Alerts */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Alertas</h2>
              
              <div className="space-y-4">
                <Alert type="success">
                  ¡Operación completada exitosamente!
                </Alert>
                <Alert type="error">
                  Error al procesar la solicitud. Por favor, intente nuevamente.
                </Alert>
                <Alert type="warning">
                  Esta acción no se puede deshacer. Proceda con precaución.
                </Alert>
                <Alert type="info">
                  Tiene 3 mensajes nuevos en su bandeja de entrada.
                </Alert>
                <Alert type="success" onClose={() => {}}>
                  Alerta con botón de cierre
                </Alert>
              </div>
            </section>

            {/* Spinners */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Spinners</h2>
              
              <Card>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">Tamaños</h3>
                    <div className="flex items-center gap-6">
                      <Spinner size="xs" />
                      <Spinner size="sm" />
                      <Spinner size="md" />
                      <Spinner size="lg" />
                      <Spinner size="xl" />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Colores</h3>
                    <div className="flex items-center gap-6">
                      <Spinner color="primary" />
                      <Spinner color="secondary" />
                      <Spinner color="success" />
                      <Spinner color="danger" />
                      <Spinner color="white" className="bg-gray-800 p-2 rounded" />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Con Texto</h3>
                    <Spinner text="Cargando..." />
                  </div>
                </div>
              </Card>
            </section>

            {/* Skeleton */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Skeleton Loaders</h2>
              
              <Card className="mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Vista Previa</h3>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setShowSkeleton(!showSkeleton)}
                  >
                    {showSkeleton ? 'Ocultar' : 'Mostrar'} Skeleton
                  </Button>
                </div>
                
                {showSkeleton ? (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium mb-2">Card Skeleton</h4>
                      <SkeletonCard />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2">Profile Skeleton</h4>
                      <SkeletonProfile />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2">Table Skeleton</h4>
                      <SkeletonTable />
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Haz clic en "Mostrar Skeleton" para ver los loaders
                  </div>
                )}
              </Card>
            </section>

            {/* Modal */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Modal</h2>
              
              <Card>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Los modales son ventanas emergentes para mostrar contenido importante.
                  </p>
                  <Button onClick={() => setModalOpen(true)}>
                    Abrir Modal
                  </Button>
                </div>
              </Card>

              <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Ejemplo de Modal"
                size="md"
              >
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Este es un ejemplo de modal con contenido personalizado.
                  </p>
                  <Alert type="info">
                    Los modales pueden contener cualquier componente.
                  </Alert>
                  <div className="flex justify-end gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => setModalOpen(false)}
                    >
                      Cancelar
                    </Button>
                    <Button onClick={() => setModalOpen(false)}>
                      Confirmar
                    </Button>
                  </div>
                </div>
              </Modal>
            </section>

            {/* Toast */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Toast Notifications</h2>
              
              <Card>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Notificaciones temporales que aparecen en la esquina de la pantalla.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      variant="success" 
                      onClick={() => handleToastDemo('success')}
                    >
                      Success Toast
                    </Button>
                    <Button 
                      variant="danger" 
                      onClick={() => handleToastDemo('error')}
                    >
                      Error Toast
                    </Button>
                    <Button 
                      variant="secondary" 
                      onClick={() => handleToastDemo('warning')}
                    >
                      Warning Toast
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => handleToastDemo('info')}
                    >
                      Info Toast
                    </Button>
                  </div>
                </div>
              </Card>
            </section>
          </div>
        )}

        {/* Tab Content: Formularios */}
        {activeTab === 1 && (
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Inputs</h2>
              
              <Card>
                <div className="space-y-6">
                  <Input
                    label="Nombre Completo"
                    placeholder="Ingrese su nombre"
                    helperText="Este campo es obligatorio"
                  />
                  
                  <Input
                    label="Email"
                    type="email"
                    placeholder="ejemplo@correo.com"
                    icon={<Mail size={18} />}
                  />
                  
                  <Input
                    label="Buscar"
                    placeholder="Buscar paciente..."
                    icon={<Search size={18} />}
                  />
                  
                  <Input
                    label="Campo con Error"
                    value="valor incorrecto"
                    error="Este campo contiene un error"
                  />
                  
                  <Input
                    label="Campo Deshabilitado"
                    value="No editable"
                    disabled
                  />
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Fecha"
                      type="date"
                    />
                    <Input
                      label="Hora"
                      type="time"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Área de Texto
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      rows="4"
                      placeholder="Escriba sus comentarios aquí..."
                    />
                  </div>
                </div>
              </Card>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Ejemplo de Formulario</h2>
              
              <Card title="Registro de Paciente">
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Nombre"
                      placeholder="Juan"
                      required
                    />
                    <Input
                      label="Apellido"
                      placeholder="Pérez"
                      required
                    />
                  </div>
                  
                  <Input
                    label="Correo Electrónico"
                    type="email"
                    placeholder="juan.perez@example.com"
                    icon={<Mail size={18} />}
                    required
                  />
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Teléfono"
                      type="tel"
                      placeholder="+57 300 123 4567"
                    />
                    <Input
                      label="Fecha de Nacimiento"
                      type="date"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Motivo de Consulta
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      rows="3"
                      placeholder="Describa el motivo de su consulta..."
                    />
                  </div>
                  
                  <Alert type="info">
                    <strong>Nota:</strong> Todos los campos marcados son obligatorios.
                  </Alert>
                  
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" type="button">
                      Cancelar
                    </Button>
                    <Button type="submit">
                      Registrar Paciente
                    </Button>
                  </div>
                </form>
              </Card>
            </section>
          </div>
        )}

        {/* Tab Content: Navegación */}
        {activeTab === 2 && (
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Paginación</h2>
              
              <Card>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">Paginación Básica</h3>
                    <Pagination
                      currentPage={currentPage}
                      totalPages={10}
                      onPageChange={setCurrentPage}
                    />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Con Muchas Páginas</h3>
                    <Pagination
                      currentPage={15}
                      totalPages={50}
                      onPageChange={() => {}}
                    />
                  </div>
                  
                  <div className="text-center text-gray-600">
                    Página actual: <strong>{currentPage}</strong> de 10
                  </div>
                </div>
              </Card>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Tabs con Badges</h2>
              
              <Card>
                <Tabs
                  tabs={[
                    { label: 'Todos', badge: 24 },
                    { label: 'Pendientes', badge: 5, icon: Bell },
                    { label: 'Completados', badge: 19, icon: Check },
                  ]}
                  activeTab={0}
                  onChange={() => {}}
                />
                
                <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center text-gray-600">
                  Contenido de la pestaña seleccionada
                </div>
              </Card>
            </section>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center text-gray-500 border-t pt-8">
          <p>Biblioteca de Componentes UI - Teleconsultas IPS</p>
          <p className="text-sm mt-2">Componentes diseñados para consistencia y accesibilidad</p>
        </div>
      </div>
    </div>
  );
};

export default ComponentShowcase;
