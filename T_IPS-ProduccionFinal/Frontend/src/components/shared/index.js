/**
 * Shared Components Library
 * 
 * Este archivo exporta todos los componentes compartidos de forma centralizada
 * para facilitar las importaciones en otros archivos del proyecto.
 * 
 * @example
 * // Importación individual
 * import { Button, Card, Input } from '@/components/shared';
 * 
 * // Importación completa
 * import * as SharedComponents from '@/components/shared';
 */

// Form Components
export { default as Button } from './Button';
export { default as Input } from './Input';

// Layout Components
export { default as Card } from './Card';
export { default as Modal } from './Modal';

// Feedback Components
export { default as Alert } from './Alert';
export { default as Badge } from './Badge';
export { default as Spinner } from './Spinner';
export { SkeletonCard, SkeletonProfile, SkeletonTable } from './Skeleton';
export { default as Toast, useToast, ToastContainer } from './Toast';

// Navigation Components
export { default as Pagination } from './Pagination';
export { default as Tabs } from './Tabs';

// Demo/Showcase
export { default as ComponentShowcase } from './ComponentShowcase';
