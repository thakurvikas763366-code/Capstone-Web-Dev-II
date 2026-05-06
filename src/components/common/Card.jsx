
/**
 * Card Component for content containers
 */
export const Card = ({ children, className = '', onClick, title }) => {
  return (
    <div className={'bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-200 ' + 
      (onClick ? 'cursor-pointer hover:shadow-xl' : '') + className}>
      {title && (
        <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
};
