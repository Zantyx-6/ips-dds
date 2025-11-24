import PropTypes from 'prop-types';

const Spinner = ({ 
  size = 'md', 
  color = 'blue', 
  className = '',
  centered = false,
  fullScreen = false,
  text = ''
}) => {
  const sizes = {
    xs: 'w-4 h-4 border-2',
    sm: 'w-6 h-6 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
    xl: 'w-16 h-16 border-4',
  };

  const colors = {
    blue: 'border-blue-200 border-t-blue-600',
    green: 'border-green-200 border-t-green-600',
    red: 'border-red-200 border-t-red-600',
    gray: 'border-gray-200 border-t-gray-600',
    white: 'border-white/30 border-t-white',
  };

  const spinner = (
    <div className={`${sizes[size]} ${colors[color]} rounded-full animate-spin ${className}`} />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="text-center">
          {spinner}
          {text && <p className="mt-4 text-white font-medium">{text}</p>}
        </div>
      </div>
    );
  }

  if (centered) {
    return (
      <div className="flex flex-col items-center justify-center p-8">
        {spinner}
        {text && <p className="mt-3 text-gray-600 text-sm">{text}</p>}
      </div>
    );
  }

  return spinner;
};

Spinner.propTypes = {
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl']),
  color: PropTypes.oneOf(['blue', 'green', 'red', 'gray', 'white']),
  className: PropTypes.string,
  centered: PropTypes.bool,
  fullScreen: PropTypes.bool,
  text: PropTypes.string,
};

export default Spinner;
