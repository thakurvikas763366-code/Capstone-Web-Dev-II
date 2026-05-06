

const FileBrowser = ({ files, activeFile, onSelectFile }) => {
  return (
    <div className="w-48 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      
      <div className="p-3 border-b border-gray-200 dark:border-gray-700">
        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
          Files
        </h4>
      </div>

      <div className="p-2 space-y-1">
        {files.map((file, index) => (
          <button
            key={index}
            onClick={() => onSelectFile(file)}
            className={`w-full px-3 py-2 rounded text-left text-sm ${
              activeFile?.name === file.type
                ? 'bg-blue-500 text-white'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            {file.name}
          </button>
        ))}
      </div>

    </div>
  )
}

export default FileBrowser