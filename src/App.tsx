import { useState } from 'react'
import { AppLayout, navItems } from './components/layout'

function App() {
  const [activePageId, setActivePageId] = useState<string>(navItems[0]?.id ?? '')

  const CurrentPage = navItems.find((item) => item.id === activePageId)?.component

  return (
    <AppLayout
      sidebarItems={navItems}
      activeItemId={activePageId}
      onSelectItem={setActivePageId}
    >
      {CurrentPage && <CurrentPage />}
    </AppLayout>
  )
}

export default App
