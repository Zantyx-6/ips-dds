import PropTypes from 'prop-types';

const Card = ({ 
  children, 
  title,
  subtitle,
  footer,
  image,
  hoverable = false,
  className = '',
  headerAction,
  ...props 
}) => {
  const cardClasses = `
    bg-white rounded-xl shadow-md overflow-hidden
    ${hoverable ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer' : 'transition-shadow duration-200'}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={cardClasses} {...props}>
      {image && (
        <div className="w-full h-48 overflow-hidden bg-gray-100">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      
      {(title || subtitle || headerAction) && (
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {title && <h3 className="text-xl font-bold text-gray-900">{title}</h3>}
              {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
            </div>
            {headerAction && (
              <div className="ml-4">
                {headerAction}
              </div>
            )}
          </div>
        </div>
      )}
      
      <div className="p-6">
        {children}
      </div>

      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  footer: PropTypes.node,
  image: PropTypes.string,
  hoverable: PropTypes.bool,
  className: PropTypes.string,
  headerAction: PropTypes.node,
};

export default Card;
