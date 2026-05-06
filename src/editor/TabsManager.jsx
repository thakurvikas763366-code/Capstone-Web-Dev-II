
import CodeEditor from './CodeEditor'
import PreviewPanel from './PreviewPanel'
import TabBar from './TabBar'

const TabsManager = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex flex-col h-full">
      
      {/* Tab Bar */}
      <TabBar activeTab={activeTab} onTabChange={onTabChange} />

      {/* Content Area */}
      <div className="flex-1 bg-white dark:bg-gray-900 overflow-hidden">
        
        {activeTab === 'edit' && (
          <CodeEditor 
            value="" 
            onChange={() => {}} 
          />
        )}

        {activeTab === 'preview' && (
          <PreviewPanel content={null} />
        )}

      </div>
    </div>
  )
}

export default TabsManager