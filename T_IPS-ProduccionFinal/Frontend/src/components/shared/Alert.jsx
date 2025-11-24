import PropTypes from 'prop-types';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const Alert = ({ 
  type = 'info', 
  title, 
  children, 
  onClose,
  className = '',
  icon: CustomIcon,
}) => {
  const types = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-500',
      text: 'text-green-800',
      icon: CheckCircle,
      iconColor: 'text-green-500',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-500',
      text: 'text-red-800',
      icon: AlertCircle,
      iconColor: 'text-red-500',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-500',
      text: 'text-yellow-800',
      icon: AlertTriangle,
      iconColor: 'text-yellow-500',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-500',
      text: 'text-blue-800',
      icon: Info,
      iconColor: 'text-blue-500',
    },
  };

  const config = types[type];
  const Icon = CustomIcon || config.icon;

  return (
    <div className={`${config.bg} border-l-4 ${config.border} p-4 rounded-lg ${className} animate-fade-in`}>
      <div className="flex items-start">
        <Icon className={`w-5 h-5 ${config.iconColor} mr-3 flex-shrink-0 mt-0.5`} />
        
        <div className="flex-1">
          {title && (
            <h3 className={`${config.text} font-medium mb-1`}>
              {title}
            </h3>
          )}
          <div className={`${config.text} text-sm`}>
            {children}
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="ml-3 flex-shrink-0 hover:opacity-70 transition-opacity"
            aria-label="Cerrar alerta"
          >
            <X className={`w-5 h-5 ${config.iconColor}`} />
          </button>
        )}
      </div>
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'error', 'warning', 'info']),
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  onClose: PropTypes.func,
  className: PropTypes.string,
  icon: PropTypes.elementType,
};

export default Alert;
