
/**
 * Button Component with variants and sizes
 */
export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  loading = false, 
  className = '',
  type = 'button',
  ...props 
}) => {
  // Styling based on props
  return (
    <button
      type={type}
      className={'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg ' + 
        (variant === 'primary' ? 'bg-blue-600 hover:bg-blue-700 text-white ' : '') +
        (variant === 'secondary' ? 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 ' : '') +
        (variant === 'outline' ? 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 ' : '') +
        (variant === 'danger' ? 'bg-red-600 hover:bg-red-700 text-white ' : '') +
        (size === 'sm' ? 'px-3 py-1.5 text-sm ' : '') + 
        (size === 'md' ? 'px-4 py-2 text-base ' : '') +
        (size === 'lg' ? 'px-6 py-3 text-lg ' : '') + className}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="mr-2">⏳</span>}
      {children}
    </button>
  );
};
