

/**
 * Code Editor Component for syntax-highlighted code editing
 */
const CodeEditor = ({
  language = 'javascript',
  value,
  onChange,
  readOnly = false,
  height = '400px'
}) => {
  return (
    <div
      className="flex-1 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col"
      style={{ height }}
    >
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <span className="text-sm font-medium text-gray-600 dark:text-gray-300 capitalize">
          {language}
        </span>
        {!readOnly && (
          <button
            onClick={() => onChange('')}
            className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            Clear Code
          </button>
        )}
      </div>

      <textarea
        className="flex-1 w-full p-4 bg-transparent resize-none focus:outline-none font-mono text-sm leading-relaxed text-gray-800 dark:text-gray-200"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={readOnly}
        spellCheck={false}
        placeholder={'// Write your ' + language + ' code here...'}
        style={{ fontFamily: 'Fira Code, JetBrains Mono, monospace' }}
      />
    </div>
  )
}

export default CodeEditor