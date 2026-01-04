import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';
import clsx from 'clsx';

/**
 * Alert Component
 * @param {Object} props
 * @param {string} props.type - 'success' | 'error' | 'warning' | 'info'
 * @param {string} props.title - Alert title
 * @param {string} props.message - Alert message
 * @param {Function} props.onClose - Close handler
 */
const Alert = ({ type = 'info', title, message, onClose, className = '' }) => {
  const types = {
    success: {
      bg: 'bg-green-50 border-green-200',
      text: 'text-green-800',
      icon: CheckCircle,
      iconColor: 'text-green-500',
    },
    error: {
      bg: 'bg-red-50 border-red-200',
      text: 'text-red-800',
      icon: XCircle,
      iconColor: 'text-red-500',
    },
    warning: {
      bg: 'bg-yellow-50 border-yellow-200',
      text: 'text-yellow-800',
      icon: AlertCircle,
      iconColor: 'text-yellow-500',
    },
    info: {
      bg: 'bg-blue-50 border-blue-200',
      text: 'text-blue-800',
      icon: Info,
      iconColor: 'text-blue-500',
    },
  };

  const config = types[type];
  const Icon = config.icon;

  return (
    <div className={clsx('rounded-lg border p-4', config.bg, className)}>
      <div className="flex items-start">
        <Icon className={clsx('h-5 w-5 mt-0.5 mr-3', config.iconColor)} />
        <div className="flex-1">
          {title && (
            <h3 className={clsx('text-sm font-semibold mb-1', config.text)}>
              {title}
            </h3>
          )}
          {message && (
            <p className={clsx('text-sm', config.text)}>{message}</p>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={clsx('ml-3 hover:opacity-70', config.text)}
          >
            <XCircle className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
