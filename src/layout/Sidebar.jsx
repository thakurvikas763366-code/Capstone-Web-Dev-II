
/**
 * Sidebar Component for navigation and shortcuts
 */
export const Sidebar = () => {
  return (
    <aside className="w-16 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <nav className="flex flex-col items-center gap-4 py-6">
        <div className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"><span>🏠</span></div>
        <div className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"><span>💻</span></div>
        <div className="mt-auto p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg flex items-center justify-center">
          <span className="text-white text-xs font-bold">+</span>
        </div>
      </nav>
    </aside>
  );
};
