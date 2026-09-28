import React, { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { type SidebarNavItem } from './sidebar.types'

export interface AppLayoutProps {
  sidebarItems: SidebarNavItem[]
  sidebarTitle?: string
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  sidebarItems,
  sidebarTitle,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const location = useLocation()

  const currentNavItem = sidebarItems.find(item => location.pathname.startsWith(item.path))
  const showSeniorSelector = currentNavItem?.requiresSeniorSelection ?? false

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-on-background">
      <Sidebar
        items={sidebarItems}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        title={sidebarTitle}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar showSeniorSelector={showSeniorSelector} />
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
