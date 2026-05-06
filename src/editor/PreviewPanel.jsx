

const PreviewPanel = ({ content }) => {
  return (
    <iframe
      title="preview"
      className="w-full h-full bg-white"
      srcDoc={content}
      sandbox="allow-scripts"
    />
  )
}

export default PreviewPanel