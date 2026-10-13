import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ShieldCheck, X } from 'lucide-react'
import { cn } from '../../lib/utils'
import { SidebarItem } from './SidebarItem'
import { SidebarLogoutButton } from './SidebarLogoutButton'
import { SeniorSelector } from './SeniorSelector'
import { type SidebarNavItem } from './sidebar.types'
import { useLogout } from '../../hooks/mutations/useAuth'

export type { SidebarNavItem }

export interface SidebarProps {
  items: SidebarNavItem[]
  isCollapsed: boolean
  onToggleCollapse: () => void
  title?: string
  className?: string
  onLogout?: () => void
  isLoggingOut?: boolean
  isMobile?: boolean
  onCloseMobile?: () => void
  onItemClick?: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  isCollapsed,
  onToggleCollapse,
  title = 'ZPI Opiekun',
  className,
  onLogout,
  isLoggingOut,
  isMobile = false,
  onCloseMobile,
  onItemClick,
}) => {
  const navigate = useNavigate()
  const logoutMutation = useLogout()

  const handleLogout = () => {
    if (onLogout) {
      onLogout()
      return
    }

    logoutMutation.mutate(undefined, {
      onSettled: () => {
        navigate('/login', { replace: true })
      },
    })
  }

  const isLogoutPending = isLoggingOut ?? logoutMutation.isPending

  return (
    <aside
      className={cn(
        'relative flex flex-col border-r border-black/10 bg-surface text-on-surface shadow-xs transition-all duration-300 ease-in-out select-none',
        isMobile ? 'w-full h-full' : isCollapsed ? 'w-20' : 'w-64',
        className
      )}
    >
      <div
        className={cn(
          'flex h-16 items-center border-b border-black/10 px-4',
          !isMobile && isCollapsed ? 'justify-center' : 'justify-between'
        )}
      >
        {isMobile ? (
          <>
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="truncate text-title-medium font-bold text-on-surface">
                {title}
              </span>
            </div>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Zamknij menu"
              title="Zamknij menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-on-surface/70 hover:bg-black/5 hover:text-on-surface transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </>
        ) : isCollapsed ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Rozwiń pasek boczny"
            title="Rozwiń pasek boczny"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface/70 hover:bg-black/5 hover:text-on-surface transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        ) : (
          <>
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="truncate text-title-medium font-bold text-on-surface">
                {title}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Zwiń pasek boczny"
              title="Zwiń pasek boczny"
              className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface/70 hover:bg-black/5 hover:text-on-surface transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <SeniorSelector isCollapsed={isMobile ? false : isCollapsed} onItemClick={onItemClick} />

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <nav className="flex flex-col gap-1.5" aria-label="Nawigacja boczna">
          {items.map((item) => (
            <SidebarItem
              key={item.id}
              id={item.id}
              path={item.path}
              label={item.label}
              icon={item.icon}
              isCollapsed={isMobile ? false : isCollapsed}
              onClick={onItemClick}
            />
          ))}
        </nav>
      </div>

      <div className="border-t border-black/10 p-3">
        <SidebarLogoutButton
          isCollapsed={isMobile ? false : isCollapsed}
          onClick={() => {
            onItemClick?.()
            handleLogout()
          }}
          isLoading={isLogoutPending}
        />
      </div>
    </aside>
  )
}
