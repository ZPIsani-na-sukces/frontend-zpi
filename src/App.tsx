import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout, navItems } from './components/layout'
import { ActiveSeniorProvider } from './contexts/ActiveSeniorContext'

function App() {
  return (
    <BrowserRouter>
      <ActiveSeniorProvider>
        <Routes>
          <Route element={<AppLayout sidebarItems={navItems} />}>
            {navItems.map((item) => {
              const Component = item.component
              return Component ? (
                <Route key={item.id} path={item.path} element={<Component />} />
              ) : null
            })}
            {navItems[0] && (
              <Route path="/" element={<Navigate to={navItems[0].path} replace />} />
            )}
            <Route path="*" element={<Navigate to={navItems[0]?.path ?? '/'} replace />} />
          </Route>
        </Routes>
      </ActiveSeniorProvider>
    </BrowserRouter>
  )
}

export default App
