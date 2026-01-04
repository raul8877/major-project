import clsx from 'clsx';
import { getStatusColor } from '../utils/helpers';

/**
 * Status Badge Component
 * @param {Object} props
 * @param {string} props.status - Status text
 * @param {string} props.className - Additional classes
 */
const Badge = ({ status, className = '' }) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
        getStatusColor(status),
        className
      )}
    >
      {status}
    </span>
  );
};

export default Badge;
