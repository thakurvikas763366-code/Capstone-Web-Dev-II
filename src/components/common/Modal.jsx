import { useEffect } from 'react';

/**
 * Modal Component for dialogs and confirmations
 */
export const Modal = ({ isOpen, onClose, title, children, size = 'md', className = '' }) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;
  
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl' };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className={'bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full ' + sizes[size] + className}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><span className="text-xl">&times;</span></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};
