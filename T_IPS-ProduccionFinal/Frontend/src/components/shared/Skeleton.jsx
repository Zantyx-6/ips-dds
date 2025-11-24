import PropTypes from 'prop-types';

const Skeleton = ({ 
  width = '100%', 
  height = '1rem', 
  circle = false,
  count = 1,
  className = '' 
}) => {
  const skeletonElement = (
    <div
      className={`
        animate-pulse bg-gray-200
        ${circle ? 'rounded-full' : 'rounded'}
        ${className}
      `}
      style={{ width, height }}
    />
  );

  if (count === 1) {
    return skeletonElement;
  }

  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>{skeletonElement}</div>
      ))}
    </div>
  );
};

Skeleton.propTypes = {
  width: PropTypes.string,
  height: PropTypes.string,
  circle: PropTypes.bool,
  count: PropTypes.number,
  className: PropTypes.string,
};

// Componentes específicos de Skeleton
export const SkeletonCard = () => (
  <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
    <Skeleton height="2rem" width="60%" />
    <Skeleton height="1rem" count={3} />
    <div className="flex gap-2 pt-2">
      <Skeleton height="2.5rem" width="5rem" />
      <Skeleton height="2.5rem" width="5rem" />
    </div>
  </div>
);

export const SkeletonProfile = () => (
  <div className="flex items-center space-x-4">
    <Skeleton circle width="4rem" height="4rem" />
    <div className="flex-1 space-y-2">
      <Skeleton height="1.5rem" width="60%" />
      <Skeleton height="1rem" width="40%" />
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 5, columns = 4 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, rowIndex) => (
      <div key={rowIndex} className="flex gap-4">
        {Array.from({ length: columns }).map((_, colIndex) => (
          <Skeleton key={colIndex} height="2.5rem" width={`${100 / columns}%`} />
        ))}
      </div>
    ))}
  </div>
);

export default Skeleton;
