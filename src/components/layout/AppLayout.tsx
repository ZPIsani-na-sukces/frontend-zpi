import React, { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Menu, ShieldCheck } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { type SidebarNavItem } from './sidebar.types'
import { useActiveSenior } from '../../contexts/ActiveSeniorContext'

export interface AppLayoutProps {
  sidebarItems: SidebarNavItem[]
  sidebarTitle?: string
  onLogout?: () => void
  isLoggingOut?: boolean
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  sidebarItems,
  sidebarTitle = 'ZPI Opiekun',
  onLogout,
  isLoggingOut,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const location = useLocation()
  const [prevPathname, setPrevPathname] = useState(location.pathname)
  const { activeSenior } = useActiveSenior()

  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname)
    setIsMobileOpen(false)
  }

  useEffect(() => {
    if (!isMobileOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileOpen])

  return (
    <div className="flex flex-col md:flex-row h-dvh w-full overflow-hidden bg-background text-on-background">
      <header className="flex md:hidden h-16 items-center justify-between border-b border-black/10 bg-surface px-4 shrink-0 z-20 select-none">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Otwórz menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface/70 hover:bg-black/5 hover:text-on-surface transition-colors cursor-pointer"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="truncate text-title-medium font-bold text-on-surface">
              {sidebarTitle}
            </span>
          </div>
        </div>

        {activeSenior && (
          <div className="flex items-center gap-2">
            <span className="text-body-small text-on-surface/70 hidden sm:inline truncate max-w-[120px]">
              {activeSenior.senior.firstName}
            </span>
            <div
              title={`${activeSenior.senior.firstName} ${activeSenior.senior.lastName}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 text-label-small font-bold"
            >
              {activeSenior.senior.firstName.charAt(0)}{activeSenior.senior.lastName.charAt(0)}
            </div>
          </div>
        )}
      </header>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu nawigacji"
            className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-surface shadow-2xl flex flex-col z-50"
          >
            <Sidebar
              items={sidebarItems}
              isCollapsed={false}
              onToggleCollapse={() => setIsMobileOpen(false)}
              title={sidebarTitle}
              onLogout={
                onLogout
                  ? () => {
                      setIsMobileOpen(false)
                      onLogout()
                    }
                  : undefined
              }
              isLoggingOut={isLoggingOut}
              isMobile
              onCloseMobile={() => setIsMobileOpen(false)}
              onItemClick={() => setIsMobileOpen(false)}
              className="w-full h-full border-r-0 shadow-none"
            />
          </div>
        </div>
      )}

      <Sidebar
        items={sidebarItems}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        title={sidebarTitle}
        onLogout={onLogout}
        isLoggingOut={isLoggingOut}
        className="hidden md:flex"
      />

      <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10 min-w-0">
        <Outlet />
      </main>
    </div>
  )
}
