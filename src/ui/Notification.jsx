import { useEffect } from 'react';

/**
 * Notification Component for alerts and messages
 */
export const Notification = ({ message, type = 'success', onClose }) => {
  // Auto-dismiss after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => onClose?.(), 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const types = { 
    success: { bg: 'bg-green-500', icon: '✅' }, 
    error: { bg: 'bg-red-500', icon: '❌' }, 
    warning: { bg: 'bg-yellow-500', icon: '⚠️' }, 
    info: { bg: 'bg-blue-500', icon: 'ℹ️' } 
  };
  const style = types[type];

  return (
    <div className={'fixed top-4 right-4 z-50 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in' + style.bg}>
      <span>{style.icon}</span>
      <span className="font-medium">{message}</span>
      {onClose && (<button onClick={onClose} className="ml-2 hover:opacity-75">&times;</button>)}
    </div>
  );
};
