import { useState } from 'react'
import { AppLayout, navItems } from './components/layout'
import { ActiveSeniorProvider } from './contexts/ActiveSeniorContext'

function App() {
  const [activePageId, setActivePageId] = useState<string>(navItems[0]?.id ?? '')

  const activeNavItem = navItems.find((item) => item.id === activePageId)
  const CurrentPage = activeNavItem?.component
  const showSeniorSelector = activeNavItem?.requiresSeniorSelection ?? false

  return (
    <ActiveSeniorProvider>
      <AppLayout
        sidebarItems={navItems}
        activeItemId={activePageId}
        onSelectItem={setActivePageId}
        showSeniorSelector={showSeniorSelector}
      >
        {CurrentPage && <CurrentPage />}
      </AppLayout>
    </ActiveSeniorProvider>
  )
}

export default App
