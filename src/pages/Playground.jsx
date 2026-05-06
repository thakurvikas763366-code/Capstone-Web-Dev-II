import { useState } from 'react'
import Navbar from '../layout/Navbar'
import Footer from '../layout/Footer'
import DarkModeToggle from '../ui/DarkModeToggle'

import CodeEditor from '../editor/CodeEditor'
import FileBrowser from '../editor/FileBrowser'
import PreviewPanel from '../editor/PreviewPanel'

const Playground = () => {
  const [activeTab, setActiveTab] = useState('edit')
  const [activeFile, setActiveFile] = useState('html')

  const fileList = [
    { name: 'index.html', type: 'html' },
    { name: 'app.js', type: 'js' },
    { name: 'styles.css', type: 'css' }
  ]

  const [files, setFiles] = useState({
    html: `<div id="app">
  <h1>Hello World</h1>
  <p>Edit HTML, CSS, JS separately</p>
</div>`,

    css: `body {
  font-family: Arial;
  text-align: center;
  padding: 40px;
}
h1 {
  color: blue;
}`,

    js: `document.querySelector("h1").addEventListener("click", () => {
  alert("Hello from app.js");
});`
  })

  const handleChange = (value) => {
    setFiles(prev => ({
      ...prev,
      [activeFile]: value
    }))
  }

  const generatePreview = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <style>${files.css}</style>
</head>
<body>
  ${files.html}
  <script>
    try {
      ${files.js}
    } catch (e) {
      document.body.innerHTML += '<pre style="color:red;">' + e + '</pre>'
    }
  </script>
</body>
</html>
`
  }

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">

      <Navbar>
        <DarkModeToggle />
        <span className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300">
          Playground Ready
        </span>
      </Navbar>

      <div className="flex-1 flex overflow-hidden">

        <FileBrowser
          files={fileList}
          activeFile={{ name: activeFile }}
          onSelectFile={(file) => setActiveFile(file.type)}
        />

        <div className="flex-1 flex flex-col">

          <div className="flex gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800">
            <button
              onClick={() => setActiveTab('edit')}
              className={activeTab === 'edit' ? 'bg-blue-500 text-white px-3 py-1 rounded' : ''}
            >
              Edit
            </button>

            <button
              onClick={() => setActiveTab('preview')}
              className={activeTab === 'preview' ? 'bg-green-500 text-white px-3 py-1 rounded' : ''}
            >
              Preview
            </button>
          </div>

          <div className="flex-1 overflow-hidden">
            {activeTab === 'edit' && (
              <CodeEditor
                value={files[activeFile]}
                onChange={handleChange}
              />
            )}

            {activeTab === 'preview' && (
              <PreviewPanel content={generatePreview()} />
            )}
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Playground