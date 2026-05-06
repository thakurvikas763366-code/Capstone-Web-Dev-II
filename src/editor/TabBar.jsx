

const TabBar = ({ activeTab, onTabChange }) => {
  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="flex justify-center gap-2 min-h-[42px]">
        
        <button
          onClick={() => onTabChange('edit')}
          className={`px-6 py-3 rounded-md text-sm font-medium transition-all ${
            activeTab === 'edit'
              ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 ring-2 ring-blue-500 dark:ring-blue-400'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => onTabChange('preview')}
          className={`px-6 py-3 rounded-md text-sm font-medium transition-all ${
            activeTab === 'preview'
              ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 ring-2 ring-green-500 dark:ring-green-400'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          👁️ Preview
        </button>

      </div>
    </div>
  )
}

export default TabBar