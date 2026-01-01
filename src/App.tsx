import { useState } from 'react'
import Tabs from './components/common/Tabs'
import PracticeView from './components/practice/PracticeView'
import GlossaryView from './components/glossary/GlossaryView'

type TabValue = 'practice' | 'glossary'

function App() {
  const [activeTab, setActiveTab] = useState<TabValue>('practice')

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <Tabs active={activeTab} onChange={setActiveTab} />

        <div role="tabpanel" id={`${activeTab}-panel`} aria-labelledby={`tab-${activeTab}`}>
          {activeTab === 'practice' && <PracticeView />}
          {activeTab === 'glossary' && <GlossaryView />}
        </div>
      </div>
    </div>
  )
}

export default App
