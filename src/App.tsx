import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout, BackendConnectionGuard, navItems, SessionGuard } from './components/layout'
import { ActiveSeniorProvider } from './contexts/ActiveSeniorContext'
import { LoginPage, RegisterPage, ForgotPasswordPage } from './pages'

function App() {
  return (
    <BrowserRouter>
      <SessionGuard />
      <BackendConnectionGuard>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          <Route
            element={
              <ActiveSeniorProvider>
                <AppLayout sidebarItems={navItems} />
              </ActiveSeniorProvider>
            }
          >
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
      </BackendConnectionGuard>
    </BrowserRouter>
  )
}

export default App
