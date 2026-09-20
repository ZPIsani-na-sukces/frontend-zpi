import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { type SidebarNavItem } from './sidebar.types'

export interface AppLayoutProps {
  children: React.ReactNode
  sidebarItems: SidebarNavItem[]
  activeItemId: string
  onSelectItem: (id: string) => void
  sidebarTitle?: string
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  sidebarItems,
  activeItemId,
  onSelectItem,
  sidebarTitle,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-on-background">
      <Sidebar
        items={sidebarItems}
        activeId={activeItemId}
        onSelect={onSelectItem}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        title={sidebarTitle}
      />
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        {children}
      </main>
    </div>
  )
}
