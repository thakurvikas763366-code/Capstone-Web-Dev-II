import React, { useState } from 'react';

/**
 * SearchBar Component with debounce support
 */
export const SearchBar = ({ placeholder = 'Search...', onSearch, className = '' }) => {
  const [query, setQuery] = useState('');

  // Debounced search
  React.useEffect(() => {
    if (onSearch) {
      const timer = setTimeout(() => {
        onSearch(query);
      }, 300); // 300ms debounce
      return () => clearTimeout(timer);
    }
  }, [query, onSearch]);

  return (
    <div className={'relative ' + className}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 pl-10 pr-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-gray-900 dark:text-white placeholder-gray-400"
      />
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
    </div>
  );
};
