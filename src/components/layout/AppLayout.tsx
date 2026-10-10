import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { type SidebarNavItem } from './sidebar.types'

export interface AppLayoutProps {
  sidebarItems: SidebarNavItem[]
  sidebarTitle?: string
  onLogout?: () => void
  isLoggingOut?: boolean
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  sidebarItems,
  sidebarTitle,
  onLogout,
  isLoggingOut,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-on-background">
      <Sidebar
        items={sidebarItems}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        title={sidebarTitle}
        onLogout={onLogout}
        isLoggingOut={isLoggingOut}
      />
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  )
}
